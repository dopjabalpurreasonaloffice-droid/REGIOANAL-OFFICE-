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

const memoryCache: Record<string, { data: any, timestamp: number }> = {};
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function getCachedData(key: string) {
  const cached = memoryCache[key];
  if (cached && (Date.now() - cached.timestamp) < CACHE_TTL) {
    return cached.data;
  }
  return null;
}

function setCachedData(key: string, data: any) {
  memoryCache[key] = { data, timestamp: Date.now() };
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errorMessage = error instanceof Error ? error.message : String(error);
  const isQuotaExceeded = errorMessage.includes('Quota limit exceeded') || errorMessage.includes('quota');
  
  const errInfo: FirestoreErrorInfo = {
    error: errorMessage,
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
  
  if (isQuotaExceeded) {
    console.warn('Firestore Quota Exceeded for operation:', operationType, 'on path:', path);
    // We don't necessarily want to throw here if we can fallback to cached data in the caller
    return true; // Indicates quota exceeded
  }

  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const SEED_CANDIDATES: Omit<Candidate, 'id'>[] = [
  {
    registrationNumber: "GDS82713840",
    name: "Rahul Sharma",
    fatherName: "Ramesh Sharma",
    motherName: "Sita Sharma",
    mobile: "9876543210",
    email: "rahul@gmail.com",
    dob: "15.08.1998",
    gender: "Male",
    community: "General",
    pwdStatus: "No",
    tenthPassedState: "Madhya Pradesh",
    yearOfPassing: "2014",
    languageStudied: "Hindi",
    presentAddress: {
      doorNo: "123",
      street: "Vijay Nagar",
      village: "Jabalpur",
      panchayat: "Jabalpur Corp",
      mandal: "Jabalpur",
      district: "Jabalpur",
      state: "Madhya Pradesh",
      pincode: "482002"
    },
    permanentAddress: {
      doorNo: "123",
      street: "Vijay Nagar",
      village: "Jabalpur",
      panchayat: "Jabalpur Corp",
      mandal: "Jabalpur",
      district: "Jabalpur",
      state: "Madhya Pradesh",
      pincode: "482002"
    },
    resultType: "Percentage",
    board: "MP Board of Secondary Education",
    subjects: [
      { name: "Hindi", marks: "85" },
      { name: "English", marks: "78" },
      { name: "Mathematics", marks: "92" },
      { name: "Science", marks: "88" },
      { name: "Social Science", marks: "81" },
      { name: "Sanskrit", marks: "84" }
    ],
    appliedPosts: [
      { division: "Jabalpur", office: "Jabalpur H.O", post: "BPM", category: "UR" }
    ],
    verificationDivision: "Jabalpur",
    feeStatus: "Paid",
    status: "Approved",
    registrationDate: "16.06.2025",
    documents: {},
    forms: []
  },
  {
    registrationNumber: "GDS48291048",
    name: "Priya Patel",
    fatherName: "Sohan Patel",
    motherName: "Kiran Patel",
    mobile: "9123456789",
    email: "priya@gmail.com",
    dob: "22.11.1999",
    gender: "Female",
    community: "OBC",
    pwdStatus: "No",
    tenthPassedState: "Madhya Pradesh",
    yearOfPassing: "2015",
    languageStudied: "Hindi",
    presentAddress: {
      doorNo: "45",
      street: "Arera Colony",
      village: "Bhopal",
      panchayat: "Bhopal Corp",
      mandal: "Bhopal",
      district: "Bhopal",
      state: "Madhya Pradesh",
      pincode: "462016"
    },
    permanentAddress: {
      doorNo: "45",
      street: "Arera Colony",
      village: "Bhopal",
      panchayat: "Bhopal Corp",
      mandal: "Bhopal",
      district: "Bhopal",
      state: "Madhya Pradesh",
      pincode: "462016"
    },
    resultType: "Percentage",
    board: "MP Board of Secondary Education",
    subjects: [
      { name: "Hindi", marks: "88" },
      { name: "English", marks: "82" },
      { name: "Mathematics", marks: "90" },
      { name: "Science", marks: "85" },
      { name: "Social Science", marks: "89" },
      { name: "Sanskrit", marks: "87" }
    ],
    appliedPosts: [
      { division: "Bhopal", office: "Bhopal G.P.O", post: "BPM", category: "OBC" }
    ],
    verificationDivision: "Bhopal",
    feeStatus: "Paid",
    status: "Pending",
    registrationDate: "18.06.2025",
    documents: {},
    forms: []
  },
  {
    registrationNumber: "GDS20491823",
    name: "Amit Verma",
    fatherName: "Rajesh Verma",
    motherName: "Sunita Verma",
    mobile: "9456123780",
    email: "amit@gmail.com",
    dob: "05.04.1997",
    gender: "Male",
    community: "SC",
    pwdStatus: "No",
    tenthPassedState: "Madhya Pradesh",
    yearOfPassing: "2013",
    languageStudied: "Hindi",
    presentAddress: {
      doorNo: "82",
      street: "Naya Bazar",
      village: "Indore",
      panchayat: "Indore Corp",
      mandal: "Indore",
      district: "Indore",
      state: "Madhya Pradesh",
      pincode: "452002"
    },
    permanentAddress: {
      doorNo: "82",
      street: "Naya Bazar",
      village: "Indore",
      panchayat: "Indore Corp",
      mandal: "Indore",
      district: "Indore",
      state: "Madhya Pradesh",
      pincode: "452002"
    },
    resultType: "Percentage",
    board: "MP Board of Secondary Education",
    subjects: [
      { name: "Hindi", marks: "76" },
      { name: "English", marks: "72" },
      { name: "Mathematics", marks: "80" },
      { name: "Science", marks: "78" },
      { name: "Social Science", marks: "74" },
      { name: "Sanskrit", marks: "79" }
    ],
    appliedPosts: [
      { division: "Indore", office: "Indore H.O", post: "ABPM", category: "SC" }
    ],
    verificationDivision: "Indore",
    feeStatus: "Paid",
    status: "Rejected",
    registrationDate: "12.06.2025",
    documents: {},
    forms: []
  }
];

function compressImageBase64(base64Str: string, maxWidth = 300, quality = 0.6): Promise<string> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      resolve(base64Str);
      return;
    }
    if (!base64Str || !base64Str.startsWith('data:image/')) {
      resolve(base64Str);
      return;
    }
    const img = new Image();
    img.src = base64Str;
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed);
        } else {
          resolve(base64Str);
        }
      } catch (e) {
        console.error('Error compressing image:', e);
        resolve(base64Str);
      }
    };
    img.onerror = () => {
      resolve(base64Str);
    };
  });
}

async function mergeSubcollectionFiles(candidateId: string, candidateData: any): Promise<any> {
  try {
    const filesCol = collection(db, 'candidates', candidateId, 'files');
    const filesSnap = await getDocs(filesCol);
    
    if (candidateData.documents === undefined) {
      candidateData.documents = {};
    }
    
    filesSnap.forEach((fileDoc) => {
      const fileId = fileDoc.id;
      const fileData = fileDoc.data();
      
      if (fileId === 'otherDocuments') {
        candidateData.otherDocuments = fileData.list || [];
      } else if (fileId.startsWith('custom_')) {
        const docName = fileData.name;
        if (docName) {
          candidateData.documents[docName] = fileData.url || '';
        }
      } else {
        candidateData[fileId] = fileData.url || '';
      }
    });
  } catch (err) {
    console.error(`Error merging subcollection files for candidate ${candidateId}:`, err);
  }
  return candidateData;
}

async function saveSubcollectionFiles(candidateId: string, updates: Record<string, any>): Promise<Record<string, any>> {
  const mainUpdates = { ...updates };
  
  // Get existing candidate details if updating (otherwise it's creation)
  let prevData: any = null;
  try {
    const prevDoc = await getDoc(doc(db, 'candidates', candidateId));
    if (prevDoc.exists()) {
      prevData = prevDoc.data();
    }
  } catch (err) {
    console.error('Error fetching previous candidate data for saveSubcollectionFiles:', err);
  }

  // Compress photo and signature if present as fresh images
  if ('photo' in mainUpdates && mainUpdates.photo && mainUpdates.photo.startsWith('data:image/')) {
    mainUpdates.photo = await compressImageBase64(mainUpdates.photo, 320, 0.6);
  }
  if ('signature' in mainUpdates && mainUpdates.signature && mainUpdates.signature.startsWith('data:image/')) {
    mainUpdates.signature = await compressImageBase64(mainUpdates.signature, 240, 0.6);
  }

  const standardFields = [
    'photo',
    'signature',
    'applicationFormUrl',
    'attestationFormUrl',
    'characterCertUrl',
    'identityCertUrl',
    'medicalCertUrl',
    'feeSlipsUrl'
  ];
  
  for (const field of standardFields) {
    if (field in mainUpdates) {
      const val = mainUpdates[field];
      const prevVal = prevData ? prevData[field] : undefined;
      
      // If values are identical, no change needed!
      if (val === prevVal) {
        continue;
      }
      
      // Special case: if val is 'uploaded' and previous was also 'uploaded' or truthy placeholder, skip
      if (val === 'uploaded' && (prevVal === 'uploaded' || prevVal)) {
        continue;
      }
      
      if (val) {
        // If it starts with data:, write. If it is just 'uploaded' but previous was empty, write if needed
        if (val === 'uploaded' && prevVal) {
          continue;
        }
        await setDoc(doc(db, 'candidates', candidateId, 'files', field), { url: val });
        mainUpdates[field] = "uploaded";
      } else {
        // Clear value: only perform delete if there was a previous value in the subcollection
        if (prevVal) {
          await deleteDoc(doc(db, 'candidates', candidateId, 'files', field));
        }
        mainUpdates[field] = "";
      }
    }
  }
  
  if ('otherDocuments' in mainUpdates) {
    const list = mainUpdates.otherDocuments;
    if (Array.isArray(list)) {
      const prevList = prevData ? prevData.otherDocuments : undefined;
      
      const hasNewUploads = list.some(item => typeof item.url === 'string' && item.url.startsWith('data:'));
      const prevLength = prevList ? prevList.length : 0;
      const lengthChanged = list.length !== prevLength;
      const namesChanged = !lengthChanged && prevList && list.some((item, idx) => item.name !== prevList[idx].name);
      
      if (hasNewUploads || lengthChanged || namesChanged) {
        if (list.length > 0 || prevLength > 0) {
          await setDoc(doc(db, 'candidates', candidateId, 'files', 'otherDocuments'), { list });
        }
        mainUpdates.otherDocuments = list.map(item => ({ name: item.name, url: "uploaded" }));
      } else {
        if (prevList) {
          mainUpdates.otherDocuments = prevList;
        }
      }
    } else {
      const prevList = prevData ? prevData.otherDocuments : undefined;
      if (prevList && prevList.length > 0) {
        await deleteDoc(doc(db, 'candidates', candidateId, 'files', 'otherDocuments'));
      }
      mainUpdates.otherDocuments = [];
    }
  }
  
  if ('documents' in mainUpdates && mainUpdates.documents) {
    const customDocs = mainUpdates.documents;
    const prevDocs = prevData ? prevData.documents : undefined;
    const updatedDocsMap = { ...prevDocs, ...customDocs };
    
    for (const [docName, dataUrl] of Object.entries(customDocs)) {
      const prevUrl = prevDocs ? prevDocs[docName] : undefined;
      
      if (dataUrl === prevUrl) {
        continue;
      }
      if (dataUrl === 'uploaded' && prevUrl) {
        continue;
      }
      
      if (typeof dataUrl === 'string' && dataUrl.startsWith('data:')) {
        const cleanId = `custom_${docName.replace(/[^a-zA-Z0-9_\-]/g, '_')}`;
        await setDoc(doc(db, 'candidates', candidateId, 'files', cleanId), { name: docName, url: dataUrl });
        updatedDocsMap[docName] = "uploaded";
      } else if (!dataUrl) {
        const cleanId = `custom_${docName.replace(/[^a-zA-Z0-9_\-]/g, '_')}`;
        if (prevUrl) {
          await deleteDoc(doc(db, 'candidates', candidateId, 'files', cleanId));
        }
        delete updatedDocsMap[docName];
      }
    }
    mainUpdates.documents = updatedDocsMap;
  }
  
  return mainUpdates;
}

export const api = {
  // Clear Memory Cache
  clearCache: () => {
    Object.keys(memoryCache).forEach(key => delete memoryCache[key]);
  },

  // Candidates
  restoreCandidates: async (): Promise<Candidate[]> => {
    const path = 'candidates';
    try {
      console.log('Restoring default candidate data...');
      const seedPromises = SEED_CANDIDATES.map(async (candidate) => {
        const docRef = await addDoc(collection(db, path), {
          ...candidate,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        return { id: docRef.id, ...candidate } as Candidate;
      });
      const seeded = await Promise.all(seedPromises);
      return seeded;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
      throw error;
    }
  },

  getCandidates: async (): Promise<Candidate[]> => {
    const path = 'candidates';
    const cached = getCachedData(path);
    if (cached) return cached;

    try {
      const q = query(collection(db, path));
      const snapshot = await getDocs(q);
      if (snapshot.empty) {
        console.log('No candidates found in database, auto-seeding candidates...');
        const seeded = await api.restoreCandidates();
        setCachedData(path, seeded);
        return seeded;
      }
      const dataPromises = snapshot.docs.map(async (docSnap) => {
        const candidateData = { id: docSnap.id, ...docSnap.data() } as Candidate;
        return mergeSubcollectionFiles(docSnap.id, candidateData);
      });
      const data = await Promise.all(dataPromises);
      setCachedData(path, data);
      return data;
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return getCachedData(path) || [];
    }
  },

  getCandidateByEmail: async (email: string): Promise<Candidate | null> => {
    const cleanedEmail = email.trim().toLowerCase();
    const path = `candidates_email_${cleanedEmail}`;

    try {
      // 1. Try exact match query
      const q = query(collection(db, 'candidates'), where('email', '==', email.trim()));
      let snapshot = await getDocs(q);
      
      // 2. Try lowercase email query if exact match returned nothing
      if (snapshot.empty) {
        const qLower = query(collection(db, 'candidates'), where('email', '==', cleanedEmail));
        snapshot = await getDocs(qLower);
      }
      
      // 3. Fallback: Fetch candidates list and do a case-insensitive match on client side.
      // This is foolproof and guarantees any email entered (or edited) will always log in correctly.
      if (snapshot.empty) {
        const allCandidates = await api.getCandidates();
        const found = allCandidates.find(c => c.email && c.email.trim().toLowerCase() === cleanedEmail);
        if (found) {
          setCachedData(path, found);
          return found;
        }
        return null;
      }

      const docSnap = snapshot.docs[0];
      const data = { id: docSnap.id, ...docSnap.data() } as Candidate;
      const merged = await mergeSubcollectionFiles(docSnap.id, data);
      setCachedData(path, merged);
      return merged;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'candidates');
      return null;
    }
  },

  createCandidate: async (candidate: Partial<Candidate>): Promise<Candidate> => {
    const path = 'candidates';
    try {
      const docRef = doc(collection(db, path));
      const candidateId = docRef.id;
      
      const processedCandidate = await saveSubcollectionFiles(candidateId, candidate);
      
      await setDoc(docRef, {
        ...processedCandidate,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      api.clearCache();
      const fullCandidate = { ...candidate, id: candidateId } as Candidate;
      return fullCandidate;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      throw error;
    }
  },

  updateCandidate: async (id: string, updates: Partial<Candidate>): Promise<Candidate> => {
    const path = `candidates/${id}`;
    try {
      const docRef = doc(db, 'candidates', id);
      
      const processedUpdates = await saveSubcollectionFiles(id, updates);
      
      await updateDoc(docRef, {
        ...processedUpdates,
        updatedAt: serverTimestamp()
      });
      
      api.clearCache();
      const updatedDoc = await getDoc(docRef);
      const fullCandidate = { id: updatedDoc.id, ...updatedDoc.data() } as Candidate;
      const mergedCandidate = await mergeSubcollectionFiles(id, fullCandidate);
      return mergedCandidate;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
      throw error;
    }
  },

  deleteCandidate: async (id: string): Promise<void> => {
    const path = `candidates/${id}`;
    try {
      // 1. Get the candidate's registration number first
      const candDoc = await getDoc(doc(db, 'candidates', id));
      if (!candDoc.exists()) return;
      
      const regNo = candDoc.data().registrationNumber;

      // 1.5. Clean subcollection documents
      const filesColRef = collection(db, 'candidates', id, 'files');
      const filesSnap = await getDocs(filesColRef);
      const deleteFilesPromises = filesSnap.docs.map(fDoc => deleteDoc(doc(db, 'candidates', id, 'files', fDoc.id)));
      await Promise.all(deleteFilesPromises);

      // 2. Delete the main profile
      await deleteDoc(doc(db, 'candidates', id));

      // 3. Clean up results (Deep Delete)
      if (regNo) {
        const resultsRef = collection(db, 'results');
        const resultsSnap = await getDocs(query(resultsRef));
        
        const deletePromises = resultsSnap.docs.map(async (rDoc) => {
          const data = rDoc.data() as DivisionResult;
          if (data.candidates && data.candidates.some(c => c.registrationNumber === regNo)) {
            const updatedCandidates = data.candidates.filter(c => c.registrationNumber !== regNo);
            await updateDoc(doc(db, 'results', rDoc.id), {
              candidates: updatedCandidates,
              updatedAt: new Date().toISOString()
            });
          }
        });
        await Promise.all(deletePromises);
      }
      api.clearCache();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
      throw error;
    }
  },

  // Notifications
  getNotifications: async (): Promise<OfficialUpdate[]> => {
    const path = 'notifications';
    const cached = getCachedData(path);
    if (cached) return cached;

    try {
      const q = query(collection(db, path));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as OfficialUpdate));
      setCachedData(path, data);
      return data;
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return getCachedData(path) || [];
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
    const cached = getCachedData(path);
    if (cached) return cached;

    try {
      const q = query(collection(db, path));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Vacancy));
      setCachedData(path, data);
      return data;
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return getCachedData(path) || [];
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

  deleteVacancy: async (id: string): Promise<void> => {
    const path = `vacancies/${id}`;
    try {
      await deleteDoc(doc(db, 'vacancies', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
      throw error;
    }
  },

  // Important Dates
  getDates: async (): Promise<{ start: string; end: string }> => {
    const path = 'config/dates';
    const cached = getCachedData(path);
    if (cached) return cached;

    try {
      const docRef = doc(db, 'config', 'dates');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data() as { start: string; end: string };
        setCachedData(path, data);
        return data;
      }
      return { start: '2025-06-15', end: '2025-07-15' };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return getCachedData(path) || { start: '2025-06-15', end: '2025-07-15' };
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
    const cached = getCachedData(path);
    if (cached) return cached;

    try {
      const docRef = doc(db, 'config', 'home');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data() as HomeConfig;
        setCachedData(path, data);
        return data;
      }
      const defaultData = {
        tickerText: "Gramin Dak Sevak (GDS) Online Engagement Special Drive Schedule-I,II & III - Important Notification Regarding Application Dates.",
        portalTitle: "Gramin Dak Sevak (GDS) Online Engagement Special Drive",
        portalSubtitle: "ग्रामीण डाक सेवक (GDS) ऑनलाइन सहभागिता विशेष अभियान – अनुसूची-I | दिनांक 01.06.2025 | अनुसूची-II दिनांक 05.08.2025 | अनुसूची-III दिनांक 12.11.2025",
        registrationStartDate: "15.06.2025",
        registrationEndDate: "28.06.2025 17:00 HRS",
        applicationStartDate: "17.06.2025",
        applicationEndDate: "05.07.2025 17:00 HRS",
        correctionStartDate: "22.08.2025",
        correctionEndDate: "23.08.2025 17:00 HRS"
      } as HomeConfig;
      return defaultData;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return getCachedData(path) || {
        tickerText: "Gramin Dak Sevak (GDS) Online Engagement Special Drive Schedule-I,II & III - Important Notification Regarding Application Dates.",
        portalTitle: "Gramin Dak Sevak (GDS) Online Engagement Special Drive",
        portalSubtitle: "ग्रामीण डाक सेवक (GDS) ऑनलाइन सहभागिता विशेष अभियान – अनुसूची-I | दिनांक 01.06.2025 | अनुसूची-II दिनांक 05.08.2025 | अनुसूची-III दिनांक 12.11.2025",
        registrationStartDate: "15.06.2025",
        registrationEndDate: "28.06.2025 17:00 HRS",
        applicationStartDate: "17.06.2025",
        applicationEndDate: "05.07.2025 17:00 HRS",
        correctionStartDate: "22.08.2025",
        correctionEndDate: "23.08.2025 17:00 HRS"
      } as HomeConfig;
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
    const cached = getCachedData(path);
    if (cached) return cached;

    try {
      const q = query(collection(db, path));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DivisionResult));
      setCachedData(path, data);
      return data;
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return getCachedData(path) || [];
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
