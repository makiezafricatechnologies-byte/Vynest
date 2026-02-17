
'use client';

/**
 * @fileOverview Core service for handling SOS emergency protocols.
 */

import { Firestore, collection, addDoc, doc, setDoc, serverTimestamp } from 'firebase/firestore';

export interface SOSPayload {
  studentId: string;
  studentName: string;
  location: { lat: number; lng: number };
  contacts: { name: string; phone: string }[];
}

/**
 * Sends SMS notifications via Africa's Talking placeholder.
 */
export async function sendEmergencySMS(studentName: string, location: { lat: number; lng: number }, contacts: { name: string; phone: string }[]) {
  const mapsUrl = `https://maps.google.com/?q=${location.lat},${location.lng}`;
  const message = `EMERGENCY ALERT: ${studentName} triggered SOS. Live location: ${mapsUrl}`;

  console.log("INITIALIZING SMS BROADCAST TO AFRICA'S TALKING...");
  
  for (const contact of contacts) {
    if (!contact.phone) continue;
    
    // In production, this would be a fetch() call to a Cloud Function or proxy
    console.log(`[SIMULATED SMS] Sent to ${contact.name} (${contact.phone}): ${message}`);
  }
}

/**
 * Initializes the SOS record in Firestore and starts tracking.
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

  return docRef.id;
}

/**
 * Updates the live location for an active emergency request.
 */
export async function updateEmergencyLocation(db: Firestore, requestId: string, location: { lat: number; lng: number }) {
  const docRef = doc(db, 'emergency_requests', requestId);
  await setDoc(docRef, { 
    location,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

/**
 * Detects if the current platform is Android.
 */
export function isAndroid() {
  if (typeof window === 'undefined') return false;
  return /Android/i.test(navigator.userAgent);
}

/**
 * Triggers haptic feedback and vibration if supported.
 */
export function triggerVibration() {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate([500, 200, 500, 200, 500]);
  }
}
