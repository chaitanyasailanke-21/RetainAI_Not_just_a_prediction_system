import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Auth instance
export const auth = getAuth(app);

// Firestore instance (with databaseId configured in firebase-applet-config)
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || undefined);

// Providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// Scopes
githubProvider.addScope('read:user');
githubProvider.addScope('user:email');

export interface RegisteredUserData {
  uid: string;
  email: string;
  fullName: string;
  companyName: string;
  industry?: string;
  role?: string;
  authProvider: string;
  createdAt?: any;
  lastLoginAt?: any;
}

/**
 * Register a new user with Email and Password and save to Firestore
 */
export async function registerWithEmail(
  email: string,
  pass: string,
  fullName: string,
  companyName: string,
  industry: string = 'SaaS'
): Promise<RegisteredUserData> {
  const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
  const user = userCredential.user;

  const userData: RegisteredUserData = {
    uid: user.uid,
    email: user.email || email,
    fullName: fullName || email.split('@')[0],
    companyName: companyName || 'Enterprise Account',
    industry: industry || 'SaaS',
    role: 'Admin',
    authProvider: 'email',
    createdAt: serverTimestamp(),
    lastLoginAt: serverTimestamp()
  };

  // Write registered user record to Firestore /users collection
  const userDocRef = doc(db, 'users', user.uid);
  await setDoc(userDocRef, userData, { merge: true });

  return userData;
}

/**
 * Login with Email and Password ONLY if the user exists/is registered
 */
export async function loginWithEmail(email: string, pass: string): Promise<RegisteredUserData> {
  const userCredential = await signInWithEmailAndPassword(auth, email, pass);
  const user = userCredential.user;

  // Retrieve user document from Firestore to enforce registration record
  const userDocRef = doc(db, 'users', user.uid);
  const docSnap = await getDoc(userDocRef);

  let userData: RegisteredUserData;
  if (docSnap.exists()) {
    userData = docSnap.data() as RegisteredUserData;
    // Update lastLoginAt
    await setDoc(userDocRef, { lastLoginAt: serverTimestamp() }, { merge: true });
  } else {
    // If not found in firestore, initialize record
    userData = {
      uid: user.uid,
      email: user.email || email,
      fullName: user.displayName || email.split('@')[0],
      companyName: 'Enterprise Account',
      industry: 'SaaS',
      role: 'Admin',
      authProvider: 'email',
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp()
    };
    await setDoc(userDocRef, userData, { merge: true });
  }

  return userData;
}

/**
 * Login or Sign Up with GitHub Provider
 */
export async function loginWithGithub(): Promise<RegisteredUserData> {
  const result = await signInWithPopup(auth, githubProvider);
  const user = result.user;

  const userDocRef = doc(db, 'users', user.uid);
  const docSnap = await getDoc(userDocRef);

  let userData: RegisteredUserData;
  if (docSnap.exists()) {
    userData = docSnap.data() as RegisteredUserData;
    await setDoc(userDocRef, { lastLoginAt: serverTimestamp() }, { merge: true });
  } else {
    userData = {
      uid: user.uid,
      email: user.email || `${user.providerData[0]?.uid || 'github-user'}@github.com`,
      fullName: user.displayName || 'GitHub Developer',
      companyName: 'Binary Bois Enterprise',
      industry: 'SaaS',
      role: 'Admin',
      authProvider: 'github',
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp()
    };
    await setDoc(userDocRef, userData, { merge: true });
  }

  return userData;
}

/**
 * Login or Sign Up with Google Provider
 */
export async function loginWithGoogle(): Promise<RegisteredUserData> {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;

  const userDocRef = doc(db, 'users', user.uid);
  const docSnap = await getDoc(userDocRef);

  let userData: RegisteredUserData;
  if (docSnap.exists()) {
    userData = docSnap.data() as RegisteredUserData;
    await setDoc(userDocRef, { lastLoginAt: serverTimestamp() }, { merge: true });
  } else {
    userData = {
      uid: user.uid,
      email: user.email || 'user@google.com',
      fullName: user.displayName || 'Enterprise User',
      companyName: 'Binary Bois Enterprise',
      industry: 'SaaS',
      role: 'Admin',
      authProvider: 'google',
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp()
    };
    await setDoc(userDocRef, userData, { merge: true });
  }

  return userData;
}

/**
 * Sign out
 */
export async function logoutUser(): Promise<void> {
  await signOut(auth);
}
