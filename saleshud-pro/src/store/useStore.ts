import { create } from 'zustand';
import { persist, createJSONStorage, StateStorage } from 'zustand/middleware';
import { AppState, ValuationField, ScriptCategory, ScriptItem } from '../types';
import { defaultValuationConfig, defaultScriptCategories } from './defaultData';

const STORAGE_VERSION = 1;

const createSafeStorage = (): StateStorage => {
  const originalStorage = localStorage;
  
  return {
    getItem: (name: string) => {
      try {
        const value = originalStorage.getItem(name);
        if (value === null) {
          return null;
        }
        return value;
      } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
      }
    },
    setItem: (name: string, value: string) => {
      try {
        originalStorage.setItem(name, value);
      } catch (error) {
        console.error('Error writing to localStorage:', error);
      }
    },
    removeItem: (name: string) => {
      try {
        originalStorage.removeItem(name);
      } catch (error) {
        console.error('Error removing from localStorage:', error);
      }
    },
  };
};

interface PersistedState {
  version: number;
  state: {
    valuationConfig?: typeof defaultValuationConfig;
    scriptCategories?: typeof defaultScriptCategories;
    isEditMode?: boolean;
  };
}

const migrate = (persistedState: unknown, version: number): unknown => {
  const state = persistedState as PersistedState;
  
  if (version === 0) {
    if (state.state && !state.state.valuationConfig) {
      state.state.valuationConfig = defaultValuationConfig;
    }
    if (state.state && !state.state.scriptCategories) {
      state.state.scriptCategories = defaultScriptCategories;
    }
  }
  
  return persistedState;
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // 初始状态
      valuationConfig: defaultValuationConfig,
      scriptCategories: defaultScriptCategories,
      isEditMode: false,

      // 估价配置相关操作
      updateValuationField: (id, newConfig) =>
        set((state) => ({
          valuationConfig: {
            ...state.valuationConfig,
            fields: state.valuationConfig.fields.map((field) =>
              field.id === id ? { ...field, ...newConfig } : field
            ),
          },
        })),

      addValuationField: (field) =>
        set((state) => ({
          valuationConfig: {
            ...state.valuationConfig,
            fields: [...state.valuationConfig.fields, field],
          },
        })),

      deleteValuationField: (id) =>
        set((state) => ({
          valuationConfig: {
            ...state.valuationConfig,
            fields: state.valuationConfig.fields.filter((field) => field.id !== id),
          },
        })),

      updateBasePrice: (price) =>
        set((state) => ({
          valuationConfig: {
            ...state.valuationConfig,
            basePrice: price,
          },
        })),

      // 话术相关操作
      addScriptCategory: (category) =>
        set((state) => ({
          scriptCategories: [
            ...state.scriptCategories,
            { ...category, id: `category-${Date.now()}` },
          ],
        })),

      editScriptCategory: (id, newName) =>
        set((state) => ({
          scriptCategories: state.scriptCategories.map((cat) =>
            cat.id === id ? { ...cat, name: newName } : cat
          ),
        })),

      deleteScriptCategory: (id) =>
        set((state) => ({
          scriptCategories: state.scriptCategories.filter((cat) => cat.id !== id),
        })),

      addScript: (categoryId, script) =>
        set((state) => ({
          scriptCategories: state.scriptCategories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  scripts: [...cat.scripts, { ...script, id: `script-${Date.now()}` }],
                }
              : cat
          ),
        })),

      editScript: (categoryId, scriptId, newText, tags) =>
        set((state) => ({
          scriptCategories: state.scriptCategories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  scripts: cat.scripts.map((script) =>
                    script.id === scriptId
                      ? { ...script, text: newText, tags: tags || script.tags }
                      : script
                  ),
                }
              : cat
          ),
        })),

      deleteScript: (categoryId, scriptId) =>
        set((state) => ({
          scriptCategories: state.scriptCategories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  scripts: cat.scripts.filter((script) => script.id !== scriptId),
                }
              : cat
          ),
        })),

      // 模式切换
      toggleEditMode: () =>
        set((state) => ({
          isEditMode: !state.isEditMode,
        })),

      // 重置功能
      resetToDefault: () =>
        set({
          valuationConfig: defaultValuationConfig,
          scriptCategories: defaultScriptCategories,
        }),
    }),
    {
      name: 'saleshud-pro-state',
      storage: createJSONStorage(createSafeStorage),
      version: STORAGE_VERSION,
      migrate,
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error('Error during storage rehydration:', error);
        } else {
          console.log('Storage rehydrated successfully');
        }
      },
    }
  )
);
