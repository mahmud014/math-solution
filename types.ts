
export type UserRole = 'ADMIN' | 'STUDENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  joinedAt: number;
}

export interface MathSolution {
  id: string;
  class: string;
  subject: string;
  chapter: string;
  question: string;
  steps: string[];
  finalAnswer: string;
  userId: string;
  userName: string;
  timestamp: number;
}

export interface StrategicInsight {
  id: string;
  userId: string;
  userName: string;
  timestamp: number;
  problemDescription: string;
  analysis: string;
  recommendations: string[];
  riskLevel: 'Low' | 'Medium' | 'High';
}

export type ClassLevel = 'Class 6' | 'Class 7' | 'Class 8' | 'Class 9' | 'Class 10' | 'SSC' | 'HSC' | 'Admission';
