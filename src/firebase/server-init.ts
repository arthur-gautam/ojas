
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

let app: FirebaseApp;
let firestore: Firestore;

// This function is for SERVER-SIDE use only.
export function initializeServerFirebase() {
  if (!getApps().length) {
    try {
      app = initializeApp(firebaseConfig);
    } catch(e) {
      console.error('Firebase server initialization failed:', e);
      // Depending on the strictness required, you might want to re-throw the error
      // or handle it gracefully. For now, we log and proceed.
      // In a real app, you might want to ensure Firebase is always available.
      if (!getApps().length) {
        // Fallback if the above fails, though it's the same call.
        // This could be a place for alternative configuration methods if you have them.
        app = initializeApp(firebaseConfig);
      } else {
        app = getApp();
      }
    }
    firestore = getFirestore(app);
  } else {
    app = getApp();
    firestore = getFirestore(app);
  }

  return { app, firestore };
}
