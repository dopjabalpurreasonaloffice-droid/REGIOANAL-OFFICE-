import { Candidate, OfficialUpdate, Vacancy, HomeConfig, DivisionResult } from '../types';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  doc, 
  deleteDoc, 
  query, 
  where,
  getDoc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db, auth } from './firebase';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const api = {
  // Candidates
  getCandidates: async (): Promise<Candidate[]> => {
    const path = 'candidates';
    try {
      const q = query(collection(db, path));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Candidate));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  getCandidateByEmail: async (email: string): Promise<Candidate | null> => {
    const path = 'candidates';
    try {
      const q = query(collection(db, path), where('email', '==', email));
      const snapshot = await getDocs(q);
      if (snapshot.empty) return null;
      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() } as Candidate;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  createCandidate: async (candidate: Partial<Candidate>): Promise<Candidate> => {
    const path = 'candidates';
    try {
      const docRef = await addDoc(collection(db, path), {
        ...candidate,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...candidate } as Candidate;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      throw error;
    }
  },

  updateCandidate: async (id: string, updates: Partial<Candidate>): Promise<Candidate> => {
    const path = `candidates/${id}`;
    try {
      const docRef = doc(db, 'candidates', id);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
      const updatedDoc = await getDoc(docRef);
      return { id: updatedDoc.id, ...updatedDoc.data() } as Candidate;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
      throw error;
    }
  },

  // Notifications
  getNotifications: async (): Promise<OfficialUpdate[]> => {
    const path = 'notifications';
    try {
      const q = query(collection(db, path));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as OfficialUpdate));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  createNotification: async (notif: Partial<OfficialUpdate>): Promise<OfficialUpdate> => {
    const path = 'notifications';
    try {
      const docRef = await addDoc(collection(db, path), {
        ...notif,
        createdAt: serverTimestamp()
      });
      return { id: docRef.id, ...notif } as OfficialUpdate;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      throw error;
    }
  },

  deleteNotification: async (id: string): Promise<void> => {
    const path = `notifications/${id}`;
    try {
      await deleteDoc(doc(db, 'notifications', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  },

  // Vacancies
  getVacancies: async (): Promise<Vacancy[]> => {
    const path = 'vacancies';
    try {
      const q = query(collection(db, path));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Vacancy));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  createVacancy: async (vacancy: Partial<Vacancy>): Promise<Vacancy> => {
    const path = 'vacancies';
    try {
      const docRef = await addDoc(collection(db, path), vacancy);
      return { id: docRef.id, ...vacancy } as Vacancy;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      throw error;
    }
  },

  // Important Dates
  getDates: async (): Promise<{ start: string; end: string }> => {
    const path = 'config/dates';
    try {
      const docRef = doc(db, 'config', 'dates');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data() as { start: string; end: string };
      }
      return { start: '2026-01-15', end: '2026-02-15' };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return { start: '2026-01-15', end: '2026-02-15' };
    }
  },

  updateDates: async (dates: { start: string; end: string }): Promise<void> => {
    const path = 'config/dates';
    try {
      await setDoc(doc(db, 'config', 'dates'), dates);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  // Home Configuration
  getHomeConfig: async (): Promise<HomeConfig> => {
    const path = 'config/home';
    try {
      const docRef = doc(db, 'config', 'home');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data() as HomeConfig;
      }
      return {
        tickerText: "Gramin Dak Sevak (GDS) Online Engagement Special Drive Schedule-I,II & III - Important Notification Regarding Application Dates.",
        portalTitle: "Gramin Dak Sevak (GDS) Online Engagement Special Drive",
        portalSubtitle: "ग्रामीण डाक सेवक (GDS) ऑनलाइन सहभागिता विशेष अभियान – अनुसूची-I | दिनांक 01.03.2025 | अनुसूची-II दिनांक 05.05.2025 | अनुसूची-III दिनांक 12.08.2025",
        registrationStartDate: "15.01.2025",
        registrationEndDate: "28.01.2025 17:00 HRS",
        applicationStartDate: "17.01.2025",
        applicationEndDate: "05.02.2025 17:00 HRS",
        correctionStartDate: "22.03.2025",
        correctionEndDate: "23.03.2025 17:00 HRS"
      } as HomeConfig;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      throw error;
    }
  },

  updateHomeConfig: async (config: Partial<HomeConfig>): Promise<void> => {
    const path = 'config/home';
    try {
      await setDoc(doc(db, 'config', 'home'), config, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
      throw error;
    }
  },

  // Results / Shortlisted Candidates
  getResults: async (): Promise<DivisionResult[]> => {
    const path = 'results';
    try {
      const q = query(collection(db, path));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DivisionResult));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  updateResult: async (id: string, result: Partial<DivisionResult>): Promise<void> => {
    const path = `results/${id}`;
    try {
      const docRef = doc(db, 'results', id);
      await setDoc(docRef, {
        ...result,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
      throw error;
    }
  },

  deleteResult: async (id: string): Promise<void> => {
    const path = `results/${id}`;
    try {
      await deleteDoc(doc(db, 'results', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
      throw error;
    }
  },
};
