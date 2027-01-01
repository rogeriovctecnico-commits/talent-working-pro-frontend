const API_URL: string =
  process.env.REACT_APP_API_URL || "http://localhost:8000";

// ─── DTOs (formato exato do backend) ───

export interface SkillDTO {
  name: string;
  level: string;
  mandatory: boolean;
  weight: number;
}

export interface QuestionDTO {
  id: string;
  text: string;
  type: string;
  options?: string[] | null;
  weight: number;
  category: string;
}

export interface JobWeightsDTO {
  technical: number;
  behavioral: number;
  cultural: number;
  experience: number;
}

export interface JobDTO {
  id: number;
  title: string;
  department: string;
  level: string;
  description: string;
  requiredSkills: SkillDTO[];
  desiredSkills: SkillDTO[];
  questions: QuestionDTO[];
  weights: JobWeightsDTO;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicJobDTO {
  id: number;
  title: string;
  department: string;
  level: string;
  description: string;
  requiredSkills: SkillDTO[];
  desiredSkills: SkillDTO[];
  createdAt: string;
  companyName: string;
}

export type ApplicationStatus =
  | "received"
  | "in_review"
  | "shortlisted"
  | "interview"
  | "approved"
  | "rejected";

export interface ApplicationCandidateDTO {
  id: number;
  jobId: number;
  jobTitle: string;
  companyName: string;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationCompanyDTO {
  id: number;
  jobId: number;
  jobTitle: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone?: string | null;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface JobCreateDTO {
  title: string;
  department: string;
  level: string;
  description: string;
  requiredSkills: SkillDTO[];
  desiredSkills: SkillDTO[];
  questions: QuestionDTO[];
  weights: JobWeightsDTO;
  status: string;
}

export type JobUpdateDTO = Partial<JobCreateDTO>;

export interface CandidateDTO {
  id: number;
  jobId: number;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  resumeFilename: string;
  resumeMime: string;
  skills: string[];
  createdAt: string;
}

export interface MatchResultDTO {
  id: number;
  jobId: number;
  candidateId: number;
  matchPercentage: number;
  matched: SkillDTO[];
  missing: SkillDTO[];
  extra: SkillDTO[];
  matchedRequiredCount: number;
  totalRequiredCount: number;
  matchedDesiredCount: number;
  totalDesiredCount: number;
  algorithmVersion: string;
  createdAt: string;
}

const AUTH_TOKEN_KEY = "talent_access_token";

export interface AdminCompanyDTO {
  id: number;
  name: string;
  slug: string;
  is_active: boolean;
  is_approved: boolean;
  created_at: string;
  user_count: number;
  job_count: number;
}

export interface AdminPlanDTO {
  id: number;
  name: string;
  code: string;
  description: string | null;
  monthly_price_cents: number;
  promotional_price_cents: number | null;
  currency: string;
  max_jobs: number;
  max_recruiters: number;
}

export interface AdminCompanyCreateDTO {
  companyName: string;
  planId: number;
  cnpj?: string;
  phone?: string;
  website?: string;
  adminFullName: string;
  adminEmail: string;
  adminPassword: string;
}

export interface CompanyDashboardDTO {
  id: number;
  name: string;
  slug: string;
  is_active: boolean;
  cnpj: string | null;
  phone: string | null;
  website: string | null;
  total_jobs: number;
  active_jobs: number;
  paused_jobs: number;
}


export interface DashboardActivityDTO {
  type: "candidate" | "analysis";
  title: string;
  description: string;
  createdAt: string;
}

export interface CompanyAnalyticsDashboardDTO {
  totalJobs: number;
  activeJobs: number;
  pausedJobs: number;
  closedJobs: number;
  totalCandidates: number;
  totalAnalyses: number;
  averageMatch: number | null;
  compatibilityBands: {
    below_40: number;
    from_40_to_59: number;
    from_60_to_79: number;
    from_80_to_100: number;
  };
  recentActivities: DashboardActivityDTO[];
}

export interface AuthUserDTO {
  id: number;
  email: string;
  role: "admin" | "company_admin" | "recruiter" | "candidate";
  email_verified: boolean;
  is_platform_admin: boolean;
}

export interface AuthResponseDTO {
  access_token: string;
  token_type: string;
  user: AuthUserDTO;
}

export interface CandidateRegisterDTO {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  city?: string;
  state?: string;
}

export interface CandidateProfileDTO {
  fullName: string;
  phone?: string | null;
  city?: string | null;
  state?: string | null;
}


const AUTH_USER_KEY = "talent_auth_user";

export const authStorage = {
  getToken: () => sessionStorage.getItem(AUTH_TOKEN_KEY),
  setToken: (token: string) => sessionStorage.setItem(AUTH_TOKEN_KEY, token),

  getUser: (): AuthUserDTO | null => {
    const stored = sessionStorage.getItem(AUTH_USER_KEY);
    if (!stored) return null;

    try {
      return JSON.parse(stored) as AuthUserDTO;
    } catch {
      sessionStorage.removeItem(AUTH_USER_KEY);
      return null;
    }
  },

  setUser: (user: AuthUserDTO) =>
    sessionStorage.setItem(AUTH_USER_KEY, JSON.stringify(user)),

  clear: () => {
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
    sessionStorage.removeItem(AUTH_USER_KEY);
  },
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  const token = authStorage.getToken();

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API ${res.status}: ${text}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  getCompanyDashboard: () =>
    request<CompanyDashboardDTO>("/api/company/profile"),

  getCompanyAnalyticsDashboard: () =>
    request<CompanyAnalyticsDashboardDTO>("/api/company/dashboard"),

  listAdminCompanies: () =>
    request<AdminCompanyDTO[]>("/api/admin/companies"),

  listAdminPlans: () =>
    request<AdminPlanDTO[]>("/api/admin/plans"),

  createAdminCompany: (payload: AdminCompanyCreateDTO) =>
    request<AdminCompanyDTO>("/api/admin/companies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),

  updateCompanyStatus: (companyId: number, isActive: boolean) =>
    request<AdminCompanyDTO>(`/api/admin/companies/${companyId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: isActive }),
    }),

  approveAdminCompany: (companyId: number) =>
    request<AdminCompanyDTO>(`/api/admin/companies/${companyId}/approve`, {
      method: "POST",
    }),

  login: (email: string, password: string) =>
    request<AuthResponseDTO>("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }),

  registerCandidate: (payload: CandidateRegisterDTO) =>
    request<{ message: string }>("/api/auth/register/candidate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),

  getCandidateProfile: () =>
    request<CandidateProfileDTO>("/api/candidate/profile"),

  updateCandidateProfile: (payload: CandidateProfileDTO) =>
    request<CandidateProfileDTO>("/api/candidate/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),

  listAvailableJobs: () =>
    request<PublicJobDTO[]>("/api/jobs/available"),

  listJobs: () => request<JobDTO[]>("/api/jobs"),
  getJob: (id: number) => request<JobDTO>(`/api/jobs/${id}`),
  createJob: (payload: JobCreateDTO) =>
    request<JobDTO>("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  updateJob: (id: number, payload: JobUpdateDTO) =>
    request<JobDTO>(`/api/jobs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  listCandidates: (jobId: number) =>
    request<CandidateDTO[]>(`/api/jobs/${jobId}/candidates`),
  uploadCandidate: (jobId: number, file: File) => {
    const form = new FormData();
    form.append("file", file);
    return request<CandidateDTO>(`/api/jobs/${jobId}/candidates`, {
      method: "POST",
      body: form,
    });
  },
  analyzeCandidate: (jobId: number, candidateId: number) =>
    request<MatchResultDTO>(
      `/api/jobs/${jobId}/candidates/${candidateId}/analyze`,
      { method: "POST" }
    ),
  listCandidateAnalyses: (jobId: number, candidateId: number) =>
    request<MatchResultDTO[]>(
      `/api/jobs/${jobId}/candidates/${candidateId}/analyses`
    ),

  deleteCandidateAnalysis: (
    jobId: number,
    candidateId: number,
    analysisId: number
  ) =>
    request<void>(
      `/api/jobs/${jobId}/candidates/${candidateId}/analyses/${analysisId}`,
      { method: "DELETE" }
    ),

  deleteCandidate: (jobId: number, candidateId: number) =>
    request<void>(`/api/jobs/${jobId}/candidates/${candidateId}`, {
      method: "DELETE",
    }),
  createApplication: (jobId: number) =>
    request<ApplicationCandidateDTO>("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId }),
    }),

  listMyApplications: () =>
    request<ApplicationCandidateDTO[]>("/api/applications/me"),

  listCompanyApplications: () =>
    request<ApplicationCompanyDTO[]>("/api/company/applications"),

  updateApplicationStatus: (applicationId: number, status: ApplicationStatus) =>
    request<ApplicationCompanyDTO>(
      `/api/company/applications/${applicationId}/status`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }
    ),

};
