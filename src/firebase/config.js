import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getMessaging, isSupported } from 'firebase/messaging';

// Using process.env for standard environment variables if available, 
// but the requested manifest says "user fills API keys". 
// I'll use placeholders that the platform should ideally inject or the user provides via .env.
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSy...",
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "medremind-pwa.firebaseapp.com",
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID || "medremind-pwa",
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "medremind-pwa.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId:             import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789:web:abcdef"
};

export const VAPID_KEY = import.meta.env.VITE_VAPID_KEY || "YOUR_VAPID_KEY";

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db   = getFirestore(app);

// Connection Test as per internal constraints
import { doc, getDocFromServer } from 'firebase/firestore';
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}
if (typeof window !== 'undefined') {
  testConnection();
}

if (typeof window !== 'undefined') {
  enableIndexedDbPersistence(db).catch(err => {
    if (err.code === 'failed-precondition') {
      console.warn('[Firebase] Multiple tabs open — offline persistence disabled');
    } else if (err.code === 'unimplemented') {
      console.warn('[Firebase] Browser does not support offline persistence');
    }
  });
}

export let messaging = null;
if (typeof window !== 'undefined') {
  isSupported().then(supported => {
    if (supported) {
      messaging = getMessaging(app);
    }
  });
}

export default app;
