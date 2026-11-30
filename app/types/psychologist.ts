export interface PsychologistModalData {
  _id: string;
  name: string;
  avatar_url: string;
}
export interface GetPsychologistsParams {
  page?: number;
  limit?: number;
  specialization?: string;
  approach?: string;
  price_max?: number;
}
export interface GetPsychologistsFilters {
  specialization?: string;
  approach?: string;
  price_max?: number;
}
// export type Specialization = 'anxiety' | 'depression';
// export type Approach = 'CBT' | 'Gestalt';
export type Language = 'English' | 'Ukrainian';
export type Condition = 'online' | 'adults';
export interface Review {
  reviewer: string;
  rating: number;
  comment: string;
}
export interface Psychologist {
  _id: string;
  name: string;
  avatar_url: string;
  specialization: string[];
  approaches: string[];
  languages: Language[];
  price_per_hour: number;
  experience_years: number;
  rating: number;
  reviews: Review[];
  about: string;
  conditions: Condition[];
  initial_consultation: boolean;
}

export interface GetPsychologistsResponse {
  items: Psychologist[];
  total: number;
  page: number;
  limit: number;
}
