import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';
import 'rxjs/add/operator/filter';
import 'rxjs/add/operator/first';
import 'rxjs/add/operator/map';
import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/firestore';
import 'firebase/storage';
import { FIREBASE_CONFIG } from '../app/firebase.config';
import { UserProfile, Sport, Level } from '../models/models';
import { createProfile, reserveExistingHandle } from './handles';

@Injectable()
export class AuthProvider {
  /** Emits the firebase user once the initial auth state is known (null = signed out). */
  user$ = new BehaviorSubject<firebase.User | null | undefined>(undefined);
  profile: UserProfile | null = null;
  profile$ = new BehaviorSubject<UserProfile | null>(null);
  private unsubProfile: () => void;
  private reservedFor = '';
  private syncingEmail = false;

  constructor() {
    if (!firebase.apps.length) {
      // Dev only: open http://localhost:8100/?emu=1 to talk to the local Firebase emulators
      // (firebase emulators:start --only auth,firestore --project demo-playat).
      // Never used unless the query param is present.
      const emu = typeof location !== 'undefined' && /[?&]emu=1/.test(location.search);
      firebase.initializeApp(emu ? { ...FIREBASE_CONFIG, projectId: 'demo-playat', apiKey: 'demo-key' } : FIREBASE_CONFIG);
      if (emu) {
        (firebase.auth() as any).useEmulator('http://localhost:9099');
        firebase.firestore().settings({ host: 'localhost:8080', ssl: false });
      }
    }
    firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => { });
    firebase.auth().onAuthStateChanged(user => {
      if (this.unsubProfile) { this.unsubProfile(); this.unsubProfile = null; }
      if (user) {
        this.unsubProfile = firebase.firestore().collection('users').doc(user.uid)
          .onSnapshot(snap => {
            if (!snap.exists) {
              if (this.registering) { return; }
              // account without a profile document (e.g. created in the console): create a default one
              const name = user.displayName || (user.email || 'Player').split('@')[0];
              createProfile(user.uid, {
                uid: user.uid, name,
                email: user.email || '', bio: '', area: 'Manama', level: 'Intermediate', sports: ['Football'],
                photoURL: user.photoURL || '', followingIds: [], followersCount: 0, createdAt: firebase.firestore.FieldValue.serverTimestamp()
              }).catch(() => { });
              return;
            }
            this.profile = { uid: snap.id, ...snap.data() } as UserProfile;
            this.profile$.next(this.profile);
            if (!this.registering) { this.syncEmail(this.profile.email); }
            if (this.reservedFor !== snap.id && !this.registering) {
              this.reservedFor = snap.id;
              reserveExistingHandle(snap.id, this.profile.handle).catch(() => { });
            }
          }, () => { });
      } else {
        this.profile = null;
        this.profile$.next(null);
      }
      this.user$.next(user);
    });
  }

  get uid(): string { const u = firebase.auth().currentUser; return u ? u.uid : ''; }

  /** Resolves with the signed in user (or null) once Firebase finished restoring the session. */
  whenReady(): Promise<firebase.User | null> {
    return new Promise(resolve => {
      const sub = this.user$.filter(u => u !== undefined).first().subscribe(u => { resolve(u as any); sub.unsubscribe(); });
    });
  }

  login(email: string, password: string) {
    return firebase.auth().signInWithEmailAndPassword(email.trim(), password);
  }

  private registering = false;

  async register(data: { name: string; email: string; password: string; area: string; level: Level; sports: Sport[] }) {
    this.registering = true;
    try { return await this.doRegister(data); } finally { this.registering = false; }
  }

  private async doRegister(data: { name: string; email: string; password: string; area: string; level: Level; sports: Sport[] }) {
    const cred = await firebase.auth().createUserWithEmailAndPassword(data.email.trim(), data.password);
    const user = cred.user;
    await user.updateProfile({ displayName: data.name });
    const profile: UserProfile = {
      uid: user.uid,
      name: data.name.trim(),
      handle: '',   // assigned by createProfile
      email: user.email,
      bio: '',
      area: data.area,
      level: data.level,
      sports: data.sports,
      photoURL: '',
      followingIds: [],
      followersCount: 0,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await createProfile(user.uid, profile);
    return user;
  }

  resetPassword(email: string) {
    return firebase.auth().sendPasswordResetEmail(email.trim());
  }

  logout() { return firebase.auth().signOut(); }

  /** Re-authenticate with the current password and set a new one. */
  async changePassword(current: string, next: string) {
    const user = firebase.auth().currentUser;
    const cred = firebase.auth.EmailAuthProvider.credential(user.email, current);
    await user.reauthenticateWithCredential(cred);
    await user.updatePassword(next);
  }

  /** Re-authenticate, then email a confirmation link to the new address. The login email changes only after it is opened. */
  async changeEmail(password: string, email: string) {
    const user = firebase.auth().currentUser;
    const cred = firebase.auth.EmailAuthProvider.credential(user.email, password);
    await user.reauthenticateWithCredential(cred);
    await user.verifyBeforeUpdateEmail(email.trim());
  }

  /** Copy a confirmed email change from Firebase Auth into the profile document. */
  private async syncEmail(saved: string) {
    const user = firebase.auth().currentUser;
    if (this.syncingEmail || !user || !user.email || user.email === saved) { return; }
    this.syncingEmail = true;
    try {
      await user.reload();   // never write a stale cached address
      const fresh = firebase.auth().currentUser;
      if (fresh && fresh.email && fresh.email !== saved) {
        await firebase.firestore().collection('users').doc(fresh.uid).update({ email: fresh.email });
      }
    } catch (e) {
      // offline, or the session expired after the change: retried on the next login
    } finally { this.syncingEmail = false; }
  }

  /** Human readable message for Firebase auth/firestore error codes. */
  static message(err: any): string {
    const code = (err && err.code) || '';
    const map: { [k: string]: string } = {
      'auth/invalid-email': 'That email address is not valid.',
      'auth/user-disabled': 'This account has been disabled.',
      'auth/user-not-found': 'No account found with this email.',
      'auth/wrong-password': 'Incorrect password. Please try again.',
      'auth/invalid-credential': 'Email or password is incorrect.',
      'auth/email-already-in-use': 'An account with this email already exists.',
      'auth/weak-password': 'Password is too weak (min 6 characters).',
      'auth/too-many-requests': 'Too many attempts. Try again in a few minutes.',
      'auth/network-request-failed': 'Network error. Check your connection.',
      'auth/user-token-expired': 'Your session has expired. Please log in again.',
      'auth/requires-recent-login': 'Please log in again and retry.',
      'auth/api-key-not-valid.-please-pass-a-valid-api-key.': 'Firebase is not configured. Set your keys in src/app/firebase.config.ts.',
      'auth/invalid-api-key': 'Firebase is not configured. Set your keys in src/app/firebase.config.ts.',
      'permission-denied': 'You do not have permission to do that.',
      'unavailable': 'Service unavailable. Check your connection.'
    };
    return map[code] || (err && err.message) || 'Something went wrong. Please try again.';
  }
}
