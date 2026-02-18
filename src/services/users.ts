import { collection, doc, getDocs, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { UserRole } from '@/contexts/AuthContext';

export interface AppUser {
  id: string;
  email: string;
  displayName?: string | null;
  role: UserRole;
  createdAt?: { toMillis: () => number };
  updatedAt?: { toMillis: () => number };
}

const USERS_COLLECTION = 'users';

export async function getUsers(): Promise<AppUser[]> {
  const snapshot = await getDocs(collection(db, USERS_COLLECTION));
  const items = snapshot.docs.map((userDoc) => ({
    id: userDoc.id,
    ...userDoc.data(),
  })) as AppUser[];

  return items.sort((a, b) => {
    const aTs = a.createdAt ? a.createdAt.toMillis() : 0;
    const bTs = b.createdAt ? b.createdAt.toMillis() : 0;
    return bTs - aTs;
  });
}

export async function setUserRole(userId: string, role: UserRole): Promise<void> {
  const ref = doc(db, USERS_COLLECTION, userId);
  await updateDoc(ref, {
    role,
    updatedAt: serverTimestamp(),
  });
}
