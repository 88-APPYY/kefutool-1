import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, ValuationField, ScriptCategory, ScriptItem } from '../types';
import { defaultValuationConfig, defaultScriptCategories } from './defaultData';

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
    }
  )
);
