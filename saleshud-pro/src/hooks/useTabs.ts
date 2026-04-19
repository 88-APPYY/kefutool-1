import { useState, useMemo } from 'react';

export interface TabItem {
  id: string;
  name: string;
}

export const useTabs = <T extends TabItem>(tabs: T[], defaultTabId?: string) => {
  const initialTabId = defaultTabId || tabs[0]?.id || '';
  const [activeTabId, setActiveTabId] = useState(initialTabId);

  const activeTab = useMemo(() => {
    return tabs.find((tab) => tab.id === activeTabId);
  }, [tabs, activeTabId]);

  return {
    activeTabId,
    activeTab,
    setActiveTabId,
  };
};
