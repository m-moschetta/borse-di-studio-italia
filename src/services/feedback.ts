import {
  addDoc,
  collection,
  doc,
  getDocs,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export type FeedbackType = 'error' | 'suggestion';

export interface ScholarshipFeedbackInput {
  scholarshipId?: string;
  scholarshipTitle?: string;
  type: FeedbackType;
  message: string;
  proposedChange?: string;
  reporterUid: string;
  reporterEmail: string;
}

export interface ScholarshipFeedback extends ScholarshipFeedbackInput {
  id: string;
  status: 'pending' | 'resolved' | 'rejected';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

const FEEDBACK_COLLECTION = 'scholarship_feedback';

export async function createScholarshipFeedback(
  data: ScholarshipFeedbackInput
): Promise<string> {
  const docRef = await addDoc(collection(db, FEEDBACK_COLLECTION), {
    ...data,
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return docRef.id;
}

export async function getScholarshipFeedback(): Promise<ScholarshipFeedback[]> {
  const snapshot = await getDocs(collection(db, FEEDBACK_COLLECTION));
  const items = snapshot.docs.map((feedbackDoc) => ({
    id: feedbackDoc.id,
    ...feedbackDoc.data(),
  })) as ScholarshipFeedback[];

  return items.sort((a, b) => {
    const aTs = a.createdAt ? a.createdAt.toMillis() : 0;
    const bTs = b.createdAt ? b.createdAt.toMillis() : 0;
    return bTs - aTs;
  });
}

export async function updateScholarshipFeedbackStatus(
  id: string,
  status: ScholarshipFeedback['status']
): Promise<void> {
  const ref = doc(db, FEEDBACK_COLLECTION, id);
  await updateDoc(ref, {
    status,
    updatedAt: serverTimestamp(),
  });
}
