import { useState, useMemo } from 'react';
import { ButtonComponent } from '@/types';
import { components } from '@/data/components';

export function useSearch() {
  const [query, setQuery] = useState('');

  const results = useMemo<ButtonComponent[]>(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return components.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some((t) => t.includes(q))
    );
  }, [query]);

  return { query, setQuery, results };
}
