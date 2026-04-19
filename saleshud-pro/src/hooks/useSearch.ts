import { useState, useMemo } from 'react';

export interface SearchableItem {
  id: string;
  text: string;
  tags?: string[];
}

export const useSearch = <T extends SearchableItem>(items: T[]) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    if (!searchQuery) {
      return items;
    }

    const query = searchQuery.toLowerCase();
    return items.filter((item) => {
      const matchesText = item.text.toLowerCase().includes(query);
      const matchesTags = item.tags?.some((tag) => tag.toLowerCase().includes(query)) ?? false;
      return matchesText || matchesTags;
    });
  }, [items, searchQuery]);

  return {
    searchQuery,
    setSearchQuery,
    filteredItems,
  };
};
