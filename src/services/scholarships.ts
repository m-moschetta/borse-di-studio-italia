import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  Timestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface Scholarship {
  id?: string;
  title: string;
  organization: string;
  description: string;
  educationLevel: string;
  amount?: string;
  deadline?: string;
  region: string;
  iseeThreshold?: string;
  meritRequirement?: string;
  applicationUrl?: string;
  requirements: string;
  status: 'active' | 'inactive';
  moderationStatus: 'pending' | 'approved' | 'rejected';
  isUserSubmitted: boolean;
  submitterEmail?: string;
  notes?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ScholarshipFilters {
  searchTerm?: string;
  educationLevel?: string;
  region?: string;
}

const SCHOLARSHIPS_COLLECTION = 'scholarships';

function toMillis(timestamp?: Timestamp): number {
  return timestamp ? timestamp.toMillis() : 0;
}

function sortByCreatedAtDesc(items: Scholarship[]): Scholarship[] {
  return [...items].sort(
    (a, b) => toMillis(b.createdAt) - toMillis(a.createdAt)
  );
}

// Get all approved scholarships
export async function getApprovedScholarships(): Promise<Scholarship[]> {
  const q = query(
    collection(db, SCHOLARSHIPS_COLLECTION),
    where('status', '==', 'active'),
    where('moderationStatus', '==', 'approved')
  );

  const snapshot = await getDocs(q);
  const items = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Scholarship[];
  return sortByCreatedAtDesc(items);
}

// Get all pending scholarships (for moderation)
export async function getPendingScholarships(): Promise<Scholarship[]> {
  const q = query(
    collection(db, SCHOLARSHIPS_COLLECTION),
    where('moderationStatus', '==', 'pending')
  );

  const snapshot = await getDocs(q);
  const items = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Scholarship[];
  return sortByCreatedAtDesc(items);
}

// Filter scholarships client-side
export function filterScholarships(
  scholarships: Scholarship[],
  filters: ScholarshipFilters
): Scholarship[] {
  let filtered = [...scholarships];

  if (filters.educationLevel) {
    filtered = filtered.filter(
      (s) => s.educationLevel === filters.educationLevel
    );
  }

  if (filters.region) {
    filtered = filtered.filter((s) => s.region === filters.region);
  }

  if (filters.searchTerm) {
    const term = filters.searchTerm.toLowerCase();
    filtered = filtered.filter(
      (s) =>
        s.title?.toLowerCase().includes(term) ||
        s.organization?.toLowerCase().includes(term) ||
        s.description?.toLowerCase().includes(term)
    );
  }

  return filtered;
}

// Create new scholarship (user submission)
export async function createScholarship(
  data: Omit<Scholarship, 'id' | 'status' | 'moderationStatus' | 'isUserSubmitted' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const now = Timestamp.now();
  const docRef = await addDoc(collection(db, SCHOLARSHIPS_COLLECTION), {
    ...data,
    status: 'inactive',
    moderationStatus: 'pending',
    isUserSubmitted: true,
    createdAt: now,
    updatedAt: now,
  });
  return docRef.id;
}

// Approve scholarship
export async function approveScholarship(id: string): Promise<void> {
  const ref = doc(db, SCHOLARSHIPS_COLLECTION, id);
  await updateDoc(ref, {
    moderationStatus: 'approved',
    status: 'active',
    updatedAt: Timestamp.now(),
  });
}

// Reject scholarship
export async function rejectScholarship(id: string): Promise<void> {
  const ref = doc(db, SCHOLARSHIPS_COLLECTION, id);
  await updateDoc(ref, {
    moderationStatus: 'rejected',
    status: 'inactive',
    updatedAt: Timestamp.now(),
  });
}

// Bulk import scholarships (for seeding)
export async function bulkImportScholarships(
  scholarships: Omit<Scholarship, 'id' | 'createdAt' | 'updatedAt'>[]
): Promise<{ success: number; error: number }> {
  const now = Timestamp.now();
  let success = 0;
  let error = 0;

  // Firestore batch limit is 500 operations
  const batchSize = 450;
  const batches: Promise<void>[] = [];

  for (let i = 0; i < scholarships.length; i += batchSize) {
    const chunk = scholarships.slice(i, i + batchSize);
    const currentBatch = writeBatch(db);

    chunk.forEach((scholarship) => {
      const docRef = doc(collection(db, SCHOLARSHIPS_COLLECTION));
      currentBatch.set(docRef, {
        ...scholarship,
        createdAt: now,
        updatedAt: now,
      });
    });

    batches.push(
      currentBatch
        .commit()
        .then(() => {
          success += chunk.length;
        })
        .catch((err) => {
          console.error('Batch error:', err);
          error += chunk.length;
        })
    );
  }

  await Promise.all(batches);
  return { success, error };
}

// Get scholarships by education level
export async function getScholarshipsByEducationLevel(
  educationLevel: string
): Promise<Scholarship[]> {
  const q = query(
    collection(db, SCHOLARSHIPS_COLLECTION),
    where('educationLevel', '==', educationLevel),
    where('status', '==', 'active'),
    where('moderationStatus', '==', 'approved')
  );

  const snapshot = await getDocs(q);
  const items = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Scholarship[];
  return sortByCreatedAtDesc(items);
}
