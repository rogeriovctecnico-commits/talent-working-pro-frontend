import { useState, useEffect } from 'react';
import { Job } from '../types';

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = () => {
    const savedJobs = localStorage.getItem('talent-pro-jobs');
    if (savedJobs) {
      const parsedJobs = JSON.parse(savedJobs);
      // Converter strings de data de volta para Date objects
      const jobsWithDates = parsedJobs.map((job: any) => ({
        ...job,
        createdAt: new Date(job.createdAt),
        updatedAt: new Date(job.updatedAt),
      }));
      setJobs(jobsWithDates);
    }
  };

  const saveJobs = (updatedJobs: Job[]) => {
    setJobs(updatedJobs);
    localStorage.setItem('talent-pro-jobs', JSON.stringify(updatedJobs));
  };

  const createJob = (jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newJob: Job = {
      ...jobData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    const updatedJobs = [...jobs, newJob];
    saveJobs(updatedJobs);
    return newJob;
  };

  const updateJob = (id: string, updates: Partial<Job>) => {
    const updatedJobs = jobs.map(job => 
      job.id === id 
        ? { ...job, ...updates, updatedAt: new Date() }
        : job
    );
    saveJobs(updatedJobs);
  };

  const deleteJob = (id: string) => {
    const updatedJobs = jobs.filter(job => job.id !== id);
    saveJobs(updatedJobs);
  };

  const getJobById = (id: string) => {
    return jobs.find(job => job.id === id);
  };

  const getActiveJobs = () => {
    return jobs.filter(job => job.status === 'active');
  };

  return {
    jobs,
    loading,
    createJob,
    updateJob,
    deleteJob,
    getJobById,
    getActiveJobs,
  };
};
