import { useState, useCallback } from 'react';
import { Job } from '../types';
import { generateQuestionsForJob } from '../data/questionBank';

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);

  const createJob = useCallback((jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => {
    // Gerar perguntas automaticamente baseadas na vaga
    const autoQuestions = generateQuestionsForJob(jobData);
    
    const newJob: Job = {
      ...jobData,
      questions: [...autoQuestions, ...jobData.questions], // Combinar auto + manuais
      id: `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setJobs(prevJobs => {
      console.log('Criando nova vaga com', newJob.questions.length, 'perguntas automáticas');
      return [...prevJobs, newJob];
    });
  }, []);

  const updateJob = useCallback((id: string, updates: Partial<Job>) => {
    setJobs(prevJobs => {
      return prevJobs.map(job => {
        if (job.id === id) {
          let updatedJob = { ...job, ...updates, updatedAt: new Date() };
          
          // Se as skills ou pesos mudaram, regenerar perguntas
          if (updates.requiredSkills || updates.desiredSkills || updates.weights) {
            const autoQuestions = generateQuestionsForJob(updatedJob);
            const manualQuestions = job.questions.filter(q => !q.id.includes('_')); // Manter perguntas manuais
            updatedJob.questions = [...autoQuestions, ...manualQuestions];
            console.log('Regenerando perguntas para vaga atualizada:', updatedJob.questions.length);
          }
          
          return updatedJob;
        }
        return job;
      });
    });
  }, []);

  const deleteJob = useCallback((id: string) => {
    setJobs(prevJobs => {
      const newJobs = prevJobs.filter(job => job.id !== id);
      console.log('Vaga excluída. Vagas restantes:', newJobs.length);
      return newJobs;
    });
  }, []);

  const regenerateQuestions = useCallback((jobId: string) => {
    setJobs(prevJobs => {
      return prevJobs.map(job => {
        if (job.id === jobId) {
          const autoQuestions = generateQuestionsForJob(job);
          const manualQuestions = job.questions.filter(q => !q.id.includes('_'));
          const updatedJob = {
            ...job,
            questions: [...autoQuestions, ...manualQuestions],
            updatedAt: new Date(),
          };
          console.log('Perguntas regeneradas:', updatedJob.questions.length);
          return updatedJob;
        }
        return job;
      });
    });
  }, []);

  const getJobById = useCallback((id: string) => {
    return jobs.find(job => job.id === id);
  }, [jobs]);

  return {
    jobs,
    createJob,
    updateJob,
    deleteJob,
    getJobById,
    regenerateQuestions,
  };
};
