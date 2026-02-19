'use client';

/**
 * @fileOverview Core service for handling hybrid SOS emergency protocols for Web and Android.
 * Synchronizes Firestore entries with robust error handling for duplicate prevention.
 */

import { 
  Firestore, 
  collection, 
  addDoc, 
  doc, 
  updateDoc, 
  serverTimestamp, 
  getDocs, 
  query, 
  where, 
  limit 
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';

export interface SOSPayload {
  studentId: string;
  studentName: string;
  location: { lat: number; lng: number };
  contacts: { name: string; phone: string }[];
}

/**
 * Initializes the SOS record in Firestore. 
 * Checks for existing active requests to prevent 'Document already exists' errors.
 */
export async function initializeEmergencyRequest(db: Firestore, payload: SOSPayload): Promise<string | null> {
  const requestRef = collection(db, 'emergency_requests');
  
  // Prevent duplicate active requests for the same student
  try {
    const activeQuery = query(
      requestRef, 
      where('studentId', '==', payload.studentId), 
      where('status', '==', 'active'),
      limit(1)
    );
    
    const existingDocs = await getDocs(activeQuery);
    if (!existingDocs.empty) {
      return existingDocs.docs[0].id;
    }

    const data = {
      studentId: payload.studentId,
      studentName: payload.studentName,
      timestamp: new Date().toISOString(),
      status: 'active',
      location: payload.location,
      priority: 'high',
      createdAt: serverTimestamp()
    };

    const docRef = await addDoc(requestRef, data);
    return docRef.id;

  } catch (error: any) {
    const permissionError = new FirestorePermissionError({
      path: 'emergency_requests',
      operation: 'create',
      requestResourceData: payload,
    } satisfies SecurityRuleContext);
    errorEmitter.emit('permission-error', permissionError);
    return null;
  }
}

/**
 * Updates the live location telemetry for real-time tracking.
 * Uses non-blocking pattern per guidelines.
 */
export function updateEmergencyLocation(db: Firestore, requestId: string, location: { lat: number; lng: number }) {
  if (!requestId) return;
  const docRef = doc(db, 'emergency_requests', requestId);
  
  updateDoc(docRef, { 
    location,
    updatedAt: serverTimestamp()
  }).catch(async (error) => {
    const permissionError = new FirestorePermissionError({
      path: docRef.path,
      operation: 'update',
      requestResourceData: { location },
    } satisfies SecurityRuleContext);
    errorEmitter.emit('permission-error', permissionError);
  });
}

/**
 * Platform Detection Node
 */
export function isAndroid() {
  if (typeof window === 'undefined') return false;
  return /Android/i.test(navigator.userAgent);
}

/**
 * Hardware Alert Nodes
 */
export function triggerHardwareAlerts() {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    // Continuous vibration for emergency
    navigator.vibrate([1000, 500, 1000, 500, 2000]);
  }
}

export function stopHardwareAlerts() {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(0);
  }
}
