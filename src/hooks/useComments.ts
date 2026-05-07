import { useState, useEffect, useCallback } from 'react';
import { Comment } from '@/types';

const STORAGE_KEY = 'btn_showcase_comments';

function loadFromStorage(): Record<string, Comment[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, Comment[]>) : {};
  } catch {
    return {};
  }
}

function saveToStorage(data: Record<string, Comment[]>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function useComments(componentId: string) {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    const all = loadFromStorage();
    setComments(all[componentId] ?? []);
  }, [componentId]);

  const addComment = useCallback(
    (author: string, text: string) => {
      const newComment: Comment = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        componentId,
        author: author.trim(),
        text: text.trim(),
        timestamp: Date.now(),
      };
      setComments((prev) => {
        const updated = [newComment, ...prev];
        const all = loadFromStorage();
        all[componentId] = updated;
        saveToStorage(all);
        return updated;
      });
    },
    [componentId]
  );

  return { comments, addComment };
}
