import { useState, useCallback, useEffect } from 'react';
import { api, CandidateDTO } from '../services/api';

export function useCandidates(jobId: string | null) {
  const [candidates, setCandidates] = useState<CandidateDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!jobId) {
      setCandidates([]);
      return;
    }
    setLoading(true);
    try {
      const data = await api.listCandidates(Number(jobId));
      setCandidates(data);
      setError(null);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addLocal = (c: CandidateDTO) =>
    setCandidates((prev) => [c, ...prev]);

  const remove = async (candidateId: number) => {
    if (!jobId) return;
    try {
      await api.deleteCandidate(Number(jobId), candidateId);
      setCandidates((prev) => prev.filter((c) => c.id !== candidateId));
    } catch (e: any) {
      setError(e.message);
      throw e;
    }
  };

  return { candidates, loading, error, refresh, addLocal, remove };
}
