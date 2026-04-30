import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';

/**
 * Maps Firebase Auth error codes to user-friendly messages
 */
export function mapFirebaseAuthError(code) {
  const messages = {
    'auth/user-not-found':       'No account found with this email address.',
    'auth/wrong-password':       'Incorrect password. Please try again.',
    'auth/invalid-email':        'Please enter a valid email address.',
    'auth/user-disabled':        'This account has been disabled.',
    'auth/too-many-requests':    'Too many failed attempts. Please try again later.',
    'auth/network-request-failed':'No internet connection. Check your network.',
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/weak-password':        'Password must be at least 8 characters.'
  };
  return messages[code] || 'Something went wrong. Please try again.';
}

export async function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function registerUser(email, password, name, phone) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  
  await updateProfile(user, { displayName: name });

  // Create Firestore profile
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    name,
    email,
    phone: phone || '',
    role: 'patient',
    notificationsEnabled: true,
    soundEnabled: true,
    vibrationEnabled: true,
    gracePeriodMinutes: 30,
    createdAt: serverTimestamp()
  });

  return user;
}

export async function logoutUser() {
  return signOut(auth);
}

export async function sendPasswordReset(email) {
  return sendPasswordResetEmail(auth, email);
}
