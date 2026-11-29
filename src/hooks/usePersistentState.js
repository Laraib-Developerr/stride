import { useEffect, useState } from 'react';

// Works like useState, but also saves the value in the browser so a page refresh
// does not lose the data. Every storage call is wrapped in try/catch because some
// browsers (private mode) block storage.
export default function usePersistentState(key, initialValue, storage = 'localStorage') {
  const [value, setValue] = useState(() => {
    try {
      const saved = window[storage].getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window[storage].setItem(key, JSON.stringify(value));
    } catch {
      /* storage not available - the app still works, data just resets on refresh */
    }
  }, [key, value, storage]);

  return [value, setValue];
}
