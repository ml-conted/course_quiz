export type Availability = 'Open' | 'Closed';
export type Duration = 'Short' | 'Long';
export type Timing = 'Daytime' | 'Weekend' | 'Late Afternoon' | 'Evening';
export type Format = 'In person' | 'Online' | 'Hybrid';

export type Topic =
  | 'Archaeology and anthropology'
  | 'The built environment'
  | 'Business and entrepreneurship'
  | 'Creative writing, literature and arts'
  | 'Economics, politics and society'
  | 'History and heritage'
  | 'Languages and communication'
  | 'Mind, health and human behaviour'
  | 'Natural sciences, environment and sustainability'
  | 'Philosophy, ethics and belief'
  | 'Research and study skills'
  | 'Technology, data and AI';

export type Language = 'en' | 'es' | 'fr' | 'zh';

export interface CourseTranslation {
  title: string;
  description: string;
  durationText: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  availability: Availability;
  duration: Duration;
  durationText: string;
  timing: Timing;
  format: Format;
  accredited: boolean;
  topics: Topic[];
  translations: Record<Language, CourseTranslation>;
}

export interface QuizAnswer {
  questionId: number;
  answerId: string;
}

export interface QuizOption {
  id: string;
  text: Record<Language, string>;
}

export interface QuizQuestion {
  id: number;
  text: Record<Language, string>;
  options: QuizOption[];
}
