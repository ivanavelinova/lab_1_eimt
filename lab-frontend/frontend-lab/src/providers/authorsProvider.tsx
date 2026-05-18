import { useCallback, useEffect, useMemo, useState } from 'react';
import type React from 'react';

import authorApi, { type CreateAuthorDto } from '../api/authorApi.ts';
import type { Author } from '../api/types/author.ts';
import AuthorsContext from '../contexts/authorContext.ts';

const AuthorsProvider = ({ children }: { children: React.ReactNode }) => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);

    try {
      const res = await authorApi.findAll();
      setAuthors(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const onAdd = useCallback(async (data: CreateAuthorDto) => {
    try {
      await authorApi.add(data);
      await fetch();
    } catch (err) {
      console.error(err);
    }
  }, [fetch]);

  const onEdit = useCallback(async (id: number, data: CreateAuthorDto) => {
    try {
      await authorApi.edit(id.toString(), data);
      await fetch();
    } catch (err) {
      console.error(err);
    }
  }, [fetch]);

  const onDelete = useCallback(async (id: number) => {
    try {
      await authorApi.delete(id.toString());
      await fetch();
    } catch (err) {
      console.error(err);
    }
  }, [fetch]);

  useEffect(() => {
    void fetch();
  }, [fetch]);

  const value = useMemo(
    () => ({
      authors,
      loading,
      onAdd,
      onEdit,
      onDelete
    }),
    [authors, loading, onAdd, onEdit, onDelete]
  );

  return (
    <AuthorsContext.Provider value={value}>
      {children}
    </AuthorsContext.Provider>
  );
};

export default AuthorsProvider;