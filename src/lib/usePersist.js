import { useCallback, useEffect, useState } from 'react';

/** useState that remembers its value on this device. The default is used for the first render so server and client match. */
export function usePersist(key, initial) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    try { const raw = localStorage.getItem(`snap:${key}`); if (raw !== null) setValue(JSON.parse(raw)); } catch {}
  }, [key]);
  const set = useCallback((v) => {
    setValue((prev) => {
      const next = typeof v === 'function' ? v(prev) : v;
      try { localStorage.setItem(`snap:${key}`, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);
  return [value, set];
}
