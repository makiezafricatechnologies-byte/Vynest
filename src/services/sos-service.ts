
'use client';

/**
 * @fileOverview Core service for handling hybrid SOS emergency protocols for Web and Android.
 */

import { Firestore, collection, addDoc, doc, setDoc, serverTimestamp } from 'firebase/firestore';

export interface SOSPayload {
  studentId: string;
  studentName: string;
  location: { lat: number; lng: number };
  contacts: { name: string; phone: string }[];
}

/**
 * Simulates sending high-priority SMS notifications via Africa's Talking placeholder.
 * This link will trigger the siren on the recipient's phone when opened.
 */
export async function sendEmergencySMS(studentName: string, location: { lat: number; lng: number }, contacts: { name: string; phone: string }[]) {
  const mapsUrl = `https://maps.google.com/?q=${location.lat},${location.lng}`;
  // In a real app, this link would point to the /campus?id=REQUEST_ID monitor page
  const portalUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/campus`;
  const message = `EMERGENCY ALERT: ${studentName} is in DANGER. Live location: ${mapsUrl}. Monitor live: ${portalUrl}`;

  console.log("INITIALIZING SMS BROADCAST PROTOCOL...");
  
  for (const contact of contacts) {
    if (!contact.phone) continue;
    // Simulation of cloud function trigger
    console.log(`[SIMULATED SMS] Sent to ${contact.name} (${contact.phone}): ${message}`);
  }
}

/**
 * Initializes the SOS record in Firestore for global monitoring.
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
 * Updates the live location telemetry for real-time tracking (10s cycle).
 */
export async function updateEmergencyLocation(db: Firestore, requestId: string, location: { lat: number; lng: number }) {
  const docRef = doc(db, 'emergency_requests', requestId);
  setDoc(docRef, { 
    location,
    updatedAt: serverTimestamp()
  }, { merge: true }).catch(err => console.error("Telemetry update failed:", err));
}

/**
 * Detects if the current platform is Android to adjust hardware alarm behavior.
 */
export function isAndroid() {
  if (typeof window === 'undefined') return false;
  return /Android/i.test(navigator.userAgent);
}

/**
 * Triggers continuous haptic vibration for Android nodes.
 */
export function triggerVibration() {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    // Vibrate in a repeating pattern
    navigator.vibrate([1000, 500, 1000, 500, 1000]);
  }
}
