import { useCallback, useEffect, useRef, useState } from 'react';

export function useCollection(fetcher, select = (response) => response.data.data) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const reload = useCallback(async () => {
    setError(null);
    try {
      const response = await fetcherRef.current();
      setData(select(response) || []);
      return true;
    } catch (caught) {
      setError(caught.response?.data?.message || caught.message || 'Request failed');
      return false;
    } finally {
      setLoading(false);
    }
  }, [select]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, loading, error, reload };
}

export default useCollection;
