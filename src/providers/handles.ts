import firebase from 'firebase/app';
import 'firebase/firestore';
import { slugHandle } from './utils';

/*
 * Unique usernames. Every handle is reserved in `usernames/{handle}` = { uid }.
 * Reservation and profile are written in one transaction, and firestore.rules
 * rejects a profile that uses a handle reserved by somebody else.
 */

export const HANDLE_TAKEN = 'This username is already taken. Try another one.';

const db = () => firebase.firestore();

/** True when another player already uses this handle. */
export async function isHandleTaken(handle: string, uid: string): Promise<boolean> {
  const reservation = await db().collection('usernames').doc(handle).get();
  if (reservation.exists && reservation.data().uid !== uid) { return true; }
  // profiles created before reservations existed
  const users = await db().collection('users').where('handle', '==', handle).limit(2).get();
  return users.docs.some(d => d.id !== uid);
}

/**
 * Reserves `handle` for `uid`, releases `previous`, and runs `write` in the same transaction.
 * Throws HANDLE_TAKEN when the handle belongs to another player.
 */
export async function saveWithHandle(uid: string, handle: string, previous: string,
  write: (tx: firebase.firestore.Transaction, userRef: firebase.firestore.DocumentReference) => void) {
  if (await isHandleTaken(handle, uid)) { throw new Error(HANDLE_TAKEN); }
  const names = db().collection('usernames');
  const userRef = db().collection('users').doc(uid);
  await db().runTransaction(async tx => {
    const next = await tx.get(names.doc(handle));
    const old = previous && previous !== handle ? await tx.get(names.doc(previous)) : null;
    if (next.exists && next.data().uid !== uid) { throw new Error(HANDLE_TAKEN); }
    if (!next.exists) { tx.set(names.doc(handle), { uid }); }
    if (old && old.exists && old.data().uid === uid) { tx.delete(old.ref); }
    write(tx, userRef);
  });
}

/** Creates a new profile with a free handle derived from the name (adds a number if needed). */
export async function createProfile(uid: string, profile: any) {
  const base = slugHandle(profile.name) + '.' + uid.substr(0, 3).toLowerCase();
  for (let i = 1; ; i++) {
    const handle = i === 1 ? base : base + i;
    try {
      await saveWithHandle(uid, handle, '', (tx, ref) => tx.set(ref, { ...profile, handle }));
      return;
    } catch (e) {
      if (e.message !== HANDLE_TAKEN || i >= 20) { throw e; }
    }
  }
}

/** Reserves the handle of an account created before reservations existed (first one wins). */
export async function reserveExistingHandle(uid: string, handle: string) {
  if (!handle || !/^[a-z0-9.]+$/.test(handle)) { return; }
  const ref = db().collection('usernames').doc(handle);
  const snap = await ref.get();
  if (!snap.exists) { await ref.set({ uid }); }
}
