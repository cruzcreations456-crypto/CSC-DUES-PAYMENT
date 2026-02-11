
export enum Level {
  L100 = '100 Level',
  L200 = '200 Level',
  L300 = '300 Level',
  L400 = '400 Level'
}

export enum DueStatus {
  UNPAID = 'UNPAID',
  PAID = 'PAID',
  PENDING = 'PENDING',
  DECLINED = 'DECLINED'
}

export interface User {
  matricNo: string;
  fullName: string;
  level: Level;
  isAdmin?: boolean;
  email?: string;
  phone?: string;
}

export interface DueItem {
  id: string;
  name: string;
  amount: number;
  description: string;
  status: DueStatus;
  level: Level;
  datePaid?: string;
  receiptImage?: string;
  reviewMessage?: string;
}

export interface VerificationRequest {
  id: string;
  studentMatric: string;
  studentName: string;
  dueId: string;
  dueName: string;
  amount: number;
  level: Level;
  image: string;
  status: 'PENDING' | 'APPROVED' | 'DECLINED';
  timestamp: string;
}

export interface PaymentRecord {
  id: string;
  studentName: string;
  matricNo: string;
  level: Level;
  dueName: string;
  amount: number;
  datePaid: string;
  reference: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  units: number;
  level: Level;
  description: string;
}

export interface GradePoint {
  grade: string;
  point: number;
}
