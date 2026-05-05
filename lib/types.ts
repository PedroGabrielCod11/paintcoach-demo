export type Medium = 'acrylic' | 'watercolor' | 'pencil';
export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Scenario = 'sky' | 'beach' | 'mountain' | 'city';

export interface UploadState {
  image: string | null;
  medium: Medium | null;
  level: Level | null;
  scenario: Scenario | null;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  tips: string[];
  completed: boolean;
}

export interface Feedback {
  corrections: string[];
  nextAction: string;
}

export interface ScoreBar {
  label: string;
  value: number;
  color: string;
}

export interface Result {
  scores: ScoreBar[];
  adjustments: string[];
}
