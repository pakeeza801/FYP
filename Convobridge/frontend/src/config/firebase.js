/*import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyD2hXoyzwwRL6Cldl4uySS2hRBKavUkdXY",
  authDomain: "convobridge-96208.firebaseapp.com",
  projectId: "convobridge-96208",
  storageBucket: "convobridge-96208.firebasestorage.app",
  messagingSenderId: "147480084251",
  appId: "1:147480084251:web:b4daddbf4dbd646ab45dbe"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);*/

/*import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';   // ✅ ADD THIS

const firebaseConfig = {
  apiKey: "AIzaSyD2hXoyzwwRL6Cldl4uySS2hRBKavUkdXY",
  authDomain: "convobridge-96208.firebaseapp.com",
  projectId: "convobridge-96208",
  storageBucket: "convobridge-96208.firebasestorage.app",
  messagingSenderId: "147480084251",
  appId: "1:147480084251:web:b4daddbf4dbd646ab45dbe"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

// ✅ YE LINE SAB SE IMPORTANT HAI
export const db = getFirestore(app);*/

import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD2hXoyzwwRL6Cldl4uySS2hRBKavUkdXY",
  authDomain: "convobridge-96208.firebaseapp.com",
  projectId: "convobridge-96208",
  storageBucket: "convobridge-96208.firebasestorage.app",
  messagingSenderId: "147480084251",
  appId: "1:147480084251:web:b4daddbf4dbd646ab45dbe"
};

const app = initializeApp(firebaseConfig);

// ✅ AUTH WITH PERSISTENCE
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

// ✅ FIRESTORE DATABASE
export const db = getFirestore(app);

/*import { initializeApp, getApps, getApp } from 'firebase/app';
import { Platform } from 'react-native';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "convobridge-96208.firebaseapp.com",
  projectId: "convobridge-96208",
  storageBucket: "convobridge-96208.firebasestorage.app",
  messagingSenderId: "147480084251",
  appId: "1:147480084251:web:b4daddbf4dbd646ab45dbe"
};

// ✅ Prevent duplicate app
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

let auth;

// ✅ Prevent auth already initialized
if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
  } catch (error) {
    auth = getAuth(app);
  }
}

export { auth };
export const db = getFirestore(app);*/