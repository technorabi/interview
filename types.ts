
export enum AppState {
  LANDING,
  CREATE_BOT,
  EVALUATION,
}

export interface ExtractedJobData {
  jobTitle: string;
  companyName: string;
  responsibilities: string[];
  mustHaveRequirements: string[];
  niceToHaveRequirements: string[];
  location?: string;
  salaryRange?: string;
}

export interface Interview {
  id: string;
  candidateName: string;
  date: string;
  transcript: string;
}

export interface EvaluationReportData {
  fitScore: number;
  strengths: string[];
  concerns: string[];
  summary: string;
  suggestedQuestions: string[];
}
