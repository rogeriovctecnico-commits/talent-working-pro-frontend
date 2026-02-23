import { useState, useCallback } from 'react';
import { Job } from '../types';

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);

  const createJob = useCallback((jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newJob: Job = {
      ...jobData,
      id: `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, // ID único
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setJobs(prevJobs => {
      console.log('Criando nova vaga:', newJob.id);
      return [...prevJobs, newJob];
    });
  }, []);

  const updateJob = useCallback((id: string, updates: Partial<Job>) => {
    setJobs(prevJobs => {
      console.log('Atualizando vaga:', id);
      return prevJobs.map(job => 
        job.id === id 
          ? { ...job, ...updates, updatedAt: new Date() }
          : job
      );
    });
  }, []);

  const deleteJob = useCallback((id: string) => {
    console.log('Tentando excluir vaga:', id);
    
    setJobs(prevJobs => {
      const jobExists = prevJobs.find(job => job.id === id);
      
      if (!jobExists) {
        console.warn('Vaga não encontrada:', id);
        return prevJobs;
      }
      
      console.log('Excluindo vaga:', id);
      const newJobs = prevJobs.filter(job => job.id !== id);
      console.log('Vagas restantes:', newJobs.length);
      
      return newJobs;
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
  };
};
