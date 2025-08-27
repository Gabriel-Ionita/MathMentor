import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'mathpath_progress_v1';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState({}); // { [topicId]: { solved: number } }
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setProgress(JSON.parse(raw));
      } catch (e) {
        // noop
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (e) {
        // noop
      }
    })();
  }, [progress]);

  const api = useMemo(() => ({
    loading,
    progress,
    markSolved: (topicId) => {
      setProgress((prev) => {
        const cur = prev[topicId]?.solved ?? 0;
        return { ...prev, [topicId]: { solved: cur + 1 } };
      });
    },
    getSolvedCount: (topicId) => progress[topicId]?.solved ?? 0,
  }), [loading, progress]);

  return (
    <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
