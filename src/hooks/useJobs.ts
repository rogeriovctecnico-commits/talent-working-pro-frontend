import { useState, useCallback, useEffect, useRef } from 'react';
import { Job } from '../types';
import { generateQuestionsForJob } from '../data/questionBank';
import { api, JobDTO, JobCreateDTO, JobUpdateDTO } from '../services/api';

// ─── Adapters: DTO do backend ↔ Job do frontend ───

function dtoToJob(dto: JobDTO): Job {
  return {
    id: String(dto.id),           // int  → string
    title: dto.title,
    department: dto.department,
    level: dto.level as Job['level'],
    description: dto.description,
    requiredSkills: dto.requiredSkills as any,
    desiredSkills: dto.desiredSkills as any,
    questions: dto.questions as any,
    weights: dto.weights as any,
    status: dto.status as Job['status'],
    createdAt: new Date(dto.createdAt),   // string → Date
    updatedAt: new Date(dto.updatedAt),
  };
}

function jobCreateToDTO(
  job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>
): JobCreateDTO {
  return {
    title: job.title,
    department: job.department,
    level: job.level,
    description: job.description,
    requiredSkills: job.requiredSkills,
    desiredSkills: job.desiredSkills,
    questions: job.questions.map((q) => ({
      id: q.id,
      text: q.text,
      type: q.type,
      options: q.options ?? null,
      weight: q.weight,
      category: q.category,
    })),
    weights: job.weights,
    status: job.status,
  };
}

function jobUpdateToDTO(updates: Partial<Job>): JobUpdateDTO {
  const dto: JobUpdateDTO = {};
  if (updates.title !== undefined) dto.title = updates.title;
  if (updates.department !== undefined) dto.department = updates.department;
  if (updates.level !== undefined) dto.level = updates.level;
  if (updates.description !== undefined) dto.description = updates.description;
  if (updates.requiredSkills !== undefined) dto.requiredSkills = updates.requiredSkills;
  if (updates.desiredSkills !== undefined) dto.desiredSkills = updates.desiredSkills;
  if (updates.questions !== undefined) {
    dto.questions = updates.questions.map((q) => ({
      id: q.id,
      text: q.text,
      type: q.type,
      options: q.options ?? null,
      weight: q.weight,
      category: q.category,
    }));
  }
  if (updates.weights !== undefined) dto.weights = updates.weights;
  if (updates.status !== undefined) dto.status = updates.status;
  return dto;
}

// ─── Hook ───

export const useJobs = (enabled: boolean = false) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const jobsRef = useRef<Job[]>([]);

  useEffect(() => {
    jobsRef.current = jobs;
  }, [jobs]);

  // Carrega vagas somente quando uma empresa estiver autenticada.
  useEffect(() => {
    if (!enabled) {
      setJobs([]);
      return;
    }

    let active = true;

    api
      .listJobs()
      .then((dtos) => {
        if (active) setJobs(dtos.map(dtoToJob));
      })
      .catch((err) => {
        if (active) console.error('Falha ao carregar vagas:', err);
      });

    return () => {
      active = false;
    };
  }, [enabled]);

  const createJob = useCallback(
    (jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => {
      const autoQuestions = generateQuestionsForJob(jobData);
      const payload = jobCreateToDTO({
        ...jobData,
        questions: [...autoQuestions, ...jobData.questions],
      });

      api
        .createJob(payload)
        .then((dto) => setJobs((prev) => [...prev, dtoToJob(dto)]))
        .catch((err) => console.error('Falha ao criar vaga:', err));
    },
    []
  );

  const updateJob = useCallback((id: string, updates: Partial<Job>) => {
    const job = jobsRef.current.find((j) => j.id === id);
    if (!job) return;

    const merged = { ...job, ...updates, updatedAt: new Date() };
    let nextUpdates: Partial<Job> = { ...updates };

    // Regenera perguntas se os requisitos, a descrição ou o nível mudarem
    if (
      updates.requiredSkills ||
      updates.desiredSkills ||
      updates.weights ||
      updates.description !== undefined ||
      updates.level !== undefined
    ) {
      const autoQuestions = generateQuestionsForJob(merged);
      const manualQuestions = job.questions.filter((q) => !q.id.includes('_'));
      merged.questions = [...autoQuestions, ...manualQuestions];
      nextUpdates.questions = merged.questions;
    }

    api
      .updateJob(Number(id), jobUpdateToDTO(nextUpdates))
      .then((dto) => {
        const updated = dtoToJob(dto);
        setJobs((prev) => prev.map((j) => (j.id === id ? updated : j)));
      })
      .catch((err) => console.error('Falha ao atualizar vaga:', err));
  }, []);

  const closeJob = useCallback((id: string) => {
    api
      .updateJob(Number(id), { status: 'closed' })
      .then((dto) => {
        const updated = dtoToJob(dto);
        setJobs((prev) => prev.map((job) => (job.id === id ? updated : job)));
      })
      .catch((err) => console.error('Falha ao encerrar vaga:', err));
  }, []);

  const regenerateQuestions = useCallback((jobId: string) => {
    const job = jobsRef.current.find((j) => j.id === jobId);
    if (!job) return;

    const autoQuestions = generateQuestionsForJob(job);
    const manualQuestions = job.questions.filter((q) => !q.id.includes('_'));
    const newQuestions = [...autoQuestions, ...manualQuestions];

    api
      .updateJob(Number(jobId), {
        questions: newQuestions.map((q: any) => ({
          id: q.id,
          text: q.text,
          type: q.type,
          options: q.options ?? null,
          weight: q.weight,
          category: q.category,
        })),
      })
      .then((dto) => {
        const updated = dtoToJob(dto);
        setJobs((prev) => prev.map((j) => (j.id === jobId ? updated : j)));
      })
      .catch((err) => console.error('Falha ao regenerar perguntas:', err));
  }, []);

  const getJobById = useCallback(
    (id: string) => jobs.find((job) => job.id === id),
    [jobs]
  );

  return {
    jobs,
    createJob,
    updateJob,
    closeJob,
    getJobById,
    regenerateQuestions,
  };
};
