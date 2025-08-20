export enum Role {
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
}

export interface Evaluation {
  feedback: string;
  grade: string;
}

export interface StudentAssignment {
  assignment: Assignment;
  evaluation?: Evaluation;
  status: 'Pending' | 'Graded';
}

export interface Student {
  id: number;
  name: string;
  avatar: string;
  assignments: StudentAssignment[];
  attendance: number;
  messages: string[];
  plan: 'free' | 'premium' | 'pro';
  email: string;
  password: string;
  phone: string;
  guardianName: string;
  guardianEmail: string;
  guardianPhone: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface MockTest {
  id: string;
  subject: string;
  duration: number; // in minutes
  questions: Question[];
}

export interface PreviousQuestionPaper {
  id: string;
  subject: string;
  year: number;
  url: string; // link to a PDF or file
}