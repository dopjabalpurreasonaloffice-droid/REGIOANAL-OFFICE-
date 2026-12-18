export type UserId = string;
export type ApplicationId = string;

export enum PostType {
  BPM = "BPM",
  ABPM = "ABPM"
}

export interface Address {
  doorNo: string;
  street: string;
  village: string;
  panchayat: string;
  mandal: string;
  district: string;
  state: string;
  pincode: string;
}

export interface Subject {
  name: string;
  marks: string;
  grade?: string;
  points?: string;
}

export interface Candidate {
  id: string;
  registrationNumber: string;
  name: string;
  fatherName: string;
  motherName: string;
  mobile: string;
  email: string;
  dob: string;
  gender: string;
  community: string;
  pwdStatus: string;
  pwdCategory?: string;
  tenthPassedState: string;
  yearOfPassing: string;
  languageStudied: string;
  photo?: string; // base64
  signature?: string; // base64
  presentAddress: Address;
  permanentAddress: Address;
  resultType: "Percentage" | "CGPA" | "GradePoints";
  board: string;
  subjects: Subject[];
  appliedPosts: AppliedPost[];
  verificationDivision: string;
  feeStatus: "Paid" | "Unpaid";
  status: "Pending" | "Approved" | "Rejected";
  registrationDate: string;
  approvalDate?: string; // Manually set approval date
  // Document specific URLs
  applicationFormUrl?: string;
  attestationFormUrl?: string;
  characterCertUrl?: string;
  identityCertUrl?: string;
  medicalCertUrl?: string;
  feeSlipsUrl?: string;
  otherDocuments?: { name: string; url: string }[]; // Support for multiple miscellaneous forms
  documents: { [key: string]: string }; // Map of documentType to fileName or status
  forms: string[]; // List of form PDF paths/IDs
}

export interface AppliedPost {
  division: string;
  office: string;
  post: string;
  category: string;
}

export interface Vacancy {
  id: string;
  division: string;
  office: string;
  postType: PostType;
  category: string;
  basicPay: string;
  isVacant: boolean;
}

export interface HomeConfig {
  tickerText: string;
  portalTitle: string;
  portalSubtitle: string;
  registrationStartDate: string;
  registrationEndDate: string;
  applicationStartDate: string;
  applicationEndDate: string;
  correctionStartDate: string;
  correctionEndDate: string;
}

export interface OfficialUpdate {
  id: string;
  title: string;
  content: string;
  category: "officialLetter" | "tender" | "recruitment" | "general";
  date: string;
  pdfUrl?: string;
  isNew: boolean;
  isActive: boolean;
}

export interface ShortlistedCandidate {
  sno: string;
  division: string;
  office: string;
  post: string;
  community: string;
  registrationNumber: string;
  candidateName: string;
  percentage: string;
  allottedAs: string;
  documentsToVerifiedWith: string;
}

export interface DivisionResult {
  id: string;
  division: string;
  title: string;
  updatedAt: string;
  candidates: ShortlistedCandidate[];
  pdfUrl?: string;
  supplementaryPdfUrl?: string;
}

