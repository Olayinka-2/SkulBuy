export interface OnboardData {
  university: string;
  interests: string[];
  firstName: string;
  lastName: string;
  faculty: string;
  department: string;
  level: string;
  phone: string;
  idFile: File | null;
}

export type OnboardStep = 1 | 2 | 3 | 4 | 5;