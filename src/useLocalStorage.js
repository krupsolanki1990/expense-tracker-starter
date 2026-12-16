import { useEffect, useState } from 'react'

// Like useState, but the value is saved to localStorage under `key` and
// restored from there on the next visit. Falls back to `initialValue` when
// nothing is stored or the stored value can't be read.
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue; // corrupt JSON or storage blocked
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or unavailable: keep working in memory
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage
