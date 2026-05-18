import { useCallback, useEffect, useState } from 'react';
import authorApi from '../api/authorApi.ts';
import type { Author } from '../api/types/author.ts';

const useAuthorDetails = (id?: string) => {
  const [authorDetails, setAuthorDetails] = useState<Author | null>(null);
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(async () => {
    if (!id) return;

    setLoading(true);

    try {
      const response = await authorApi.findById(id);
      setAuthorDetails(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void fetch();
  }, [fetch]);

  return { authorDetails, loading };
};

export default useAuthorDetails;