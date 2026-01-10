// 估价字段配置接口
export interface ValuationField {
  id: string;
  label: string;
  type: 'number' | 'boolean' | 'select';
  price: number;
  options?: { label: string; value: number }[];
}

// 估价模型整体配置
export interface ValuationConfig {
  basePrice: number;
  fields: ValuationField[];
}

// 话术项接口
export interface ScriptItem {
  id: string;
  text: string;
  tags?: string[];
}

// 话术分类接口
export interface ScriptCategory {
  id: string;
  name: string;
  scripts: ScriptItem[];
}

// 全局应用状态
export interface AppState {
  // 状态数据
  valuationConfig: ValuationConfig;
  scriptCategories: ScriptCategory[];
  isEditMode: boolean;
  
  // 估价配置相关操作
  updateValuationField: (id: string, newConfig: Partial<ValuationField>) => void;
  addValuationField: (field: ValuationField) => void;
  deleteValuationField: (id: string) => void;
  updateBasePrice: (price: number) => void;
  
  // 话术相关操作
  addScriptCategory: (category: Omit<ScriptCategory, 'id'>) => void;
  editScriptCategory: (id: string, newName: string) => void;
  deleteScriptCategory: (id: string) => void;
  addScript: (categoryId: string, script: Omit<ScriptItem, 'id'>) => void;
  editScript: (categoryId: string, scriptId: string, newText: string, tags?: string[]) => void;
  deleteScript: (categoryId: string, scriptId: string) => void;
  
  // 模式切换
  toggleEditMode: () => void;
  
  // 重置功能
  resetToDefault: () => void;
}
