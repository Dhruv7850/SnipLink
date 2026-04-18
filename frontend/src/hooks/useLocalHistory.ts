import { useState, useEffect } from "react";

export interface HistoryItem {
  originalUrl: string;
  shortUrl: string;
  createdAt: string;
}

const STORAGE_KEY = "url-shortener-history";

export function useLocalHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  const addItem = (originalUrl: string, shortUrl: string) => {
    const newItem: HistoryItem = {
      originalUrl,
      shortUrl,
      createdAt: new Date().toISOString(),
    };
    const updated = [newItem, ...history];
    setHistory(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { history, addItem, clearHistory };
}
