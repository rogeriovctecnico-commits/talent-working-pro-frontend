export interface Job {
  id: string;
  title: string;
  department: string;
  level: 'junior' | 'pleno' | 'senior' | 'especialista';
  description: string;
  requiredSkills: Skill[];
  desiredSkills: Skill[];
  questions: Question[];
  weights: JobWeights;
  status: 'active' | 'paused' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}

export interface Skill {
  name: string;
  level: 'básico' | 'intermediário' | 'avançado';
  mandatory: boolean;
  weight: number;
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple' | 'scale' | 'text' | 'boolean';
  options?: string[];
  weight: number;
  category: 'technical' | 'behavioral' | 'cultural' | 'experience';
}

export interface JobWeights {
  technical: number;
  behavioral: number;
  cultural: number;
  experience: number;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  resumeFile: File | null;
  resumeAnalysis: ResumeAnalysis | null;
  questionnaireAnswers: QuestionnaireAnswer[];
  jobId: string;
  overallScore: number;
  recommendation: 'strong_yes' | 'yes' | 'maybe' | 'no' | 'strong_no';
  createdAt: Date;
}

export interface ResumeAnalysis {
  extractedSkills: Skill[];
  experience: {
    totalYears: number;
    level: 'junior' | 'pleno' | 'senior' | 'especialista';
    companies: Company[];
  };
  education: Education[];
  certifications: string[];
  languages: Language[];
  summary: string;
}

export interface Company {
  name: string;
  position: string;
  startDate: string;
  endDate: string;
  duration: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  status: 'completed' | 'in_progress' | 'incomplete';
}

export interface Language {
  name: string;
  level: 'básico' | 'intermediário' | 'avançado' | 'fluente' | 'nativo';
}

export interface QuestionnaireAnswer {
  questionId: string;
  answer: string | number | boolean;
  score: number;
}

export interface AnalysisResult {
  candidate: Candidate;
  job: Job;
  scores: {
    technical: number;
    behavioral: number;
    cultural: number;
    experience: number;
    overall: number;
  };
  skillsMatch: {
    matched: Skill[];
    missing: Skill[];
    extra: Skill[];
    matchPercentage: number;
  };
  recommendation: {
    decision: 'strong_yes' | 'yes' | 'maybe' | 'no' | 'strong_no';
    reasoning: string[];
    nextSteps: string[];
  };
  redFlags: string[];
  strengths: string[];
}
