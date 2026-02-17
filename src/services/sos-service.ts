
'use client';

/**
 * @fileOverview Core service for handling hybrid SOS emergency protocols for Web and Android.
 * Synchronizes Firestore entries, simulated RTDB tracking, and high-priority SMS notifications.
 */

import { Firestore, collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';

export interface SOSPayload {
  studentId: string;
  studentName: string;
  location: { lat: number; lng: number };
  contacts: { name: string; phone: string }[];
}

/**
 * Initializes the SOS record in Firestore. 
 * In a production environment, a Cloud Function would trigger on this creation to send SMS/FCM.
 */
export async function initializeEmergencyRequest(db: Firestore, payload: SOSPayload) {
  const requestRef = collection(db, 'emergency_requests');
  
  const docRef = await addDoc(requestRef, {
    studentId: payload.studentId,
    studentName: payload.studentName,
    timestamp: new Date().toISOString(),
    status: 'active',
    location: payload.location,
    priority: 'high',
    createdAt: serverTimestamp()
  });

  // Simulated SMS Broadcast to emergency contacts
  const mapsUrl = `https://maps.google.com/?q=${payload.location.lat},${payload.location.lng}`;
  payload.contacts.forEach(contact => {
    if (contact.phone) {
      console.log(`[SIMULATED SMS] TO: ${contact.phone} | MSG: EMERGENCY ALERT: ${payload.studentName} triggered SOS. Live location: ${mapsUrl}`);
    }
  });

  return docRef.id;
}

/**
 * Updates the live location telemetry for real-time tracking (10s cycle).
 * This logic ensures security and admin nodes see the scholar's movement.
 */
export async function updateEmergencyLocation(db: Firestore, requestId: string, location: { lat: number; lng: number }) {
  const docRef = doc(db, 'emergency_requests', requestId);
  updateDoc(docRef, { 
    location,
    updatedAt: serverTimestamp()
  }).catch(err => console.error("Telemetry update failed:", err));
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
    // Vibrate in a repeating SOS-style pattern
    navigator.vibrate([1000, 500, 1000, 500, 1000]);
  }
}

export function stopHardwareAlerts() {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(0);
  }
}
