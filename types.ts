
export enum UserRole {
  USER = 'USER',
  LAWYER = 'LAWYER'
}

export interface LawyerProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  country: string;
  practiceAreas: string[];
  experience: number; // years
  languages: string[];
  bio: string;
  rating: number;
  imageUrl: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  profile?: LawyerProfile;
  bookmarks?: string[]; // Array of Lawyer IDs
}

export interface AuthState {
  user: User | null;
  token: string | null;
}

export type FilterOptions = {
  country: string;
  practiceArea: string;
  minExperience: number;
};
