import { useState, useEffect, useCallback } from 'react';
import {
  getApprovedScholarships,
  getPendingScholarships,
  filterScholarships,
  createScholarship,
  approveScholarship,
  rejectScholarship,
  Scholarship,
  ScholarshipFilters,
} from '@/services/scholarships';

// Hook for fetching approved scholarships
export function useApprovedScholarships(filters: ScholarshipFilters = {}) {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchScholarships = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getApprovedScholarships();
      const filtered = filterScholarships(data, filters);
      setScholarships(filtered);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore sconosciuto');
    } finally {
      setLoading(false);
    }
  }, [filters.searchTerm, filters.educationLevel, filters.region]);

  useEffect(() => {
    fetchScholarships();
  }, [fetchScholarships]);

  return { scholarships, loading, error, refetch: fetchScholarships };
}

// Hook for fetching pending scholarships (admin)
export function usePendingScholarships() {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchScholarships = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPendingScholarships();
      setScholarships(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore sconosciuto');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchScholarships();
  }, [fetchScholarships]);

  const approve = useCallback(async (id: string) => {
    await approveScholarship(id);
    await fetchScholarships();
  }, [fetchScholarships]);

  const reject = useCallback(async (id: string) => {
    await rejectScholarship(id);
    await fetchScholarships();
  }, [fetchScholarships]);

  return {
    scholarships,
    loading,
    error,
    refetch: fetchScholarships,
    approve,
    reject,
  };
}

// Hook for creating scholarship submission
export function useCreateScholarship() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(
    async (data: {
      title: string;
      organization: string;
      description: string;
      educationLevel: string;
      region: string;
      requirements: string;
      amount?: string;
      deadline?: string;
      iseeThreshold?: string;
      meritRequirement?: string;
      applicationUrl?: string;
      submitterEmail?: string;
      notes?: string;
    }) => {
      setLoading(true);
      setError(null);
      try {
        const id = await createScholarship(data);
        return id;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Errore sconosciuto');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { submit, loading, error };
}
