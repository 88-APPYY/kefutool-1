import { useState, useCallback, memo } from 'react';
import { useStore } from '../store/useStore';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { ValuationField } from '../types';

type FieldType = ValuationField['type'];

const isValidFieldType = (type: string): type is FieldType => {
  return type === 'number' || type === 'boolean' || type === 'select';
};

const ModelEditorComponent = () => {
  const {
    valuationConfig,
    updateBasePrice,
    addValuationField,
    updateValuationField,
    deleteValuationField,
    resetToDefault,
  } = useStore();

  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);
  const [showAddField, setShowAddField] = useState(false);
  
  const [newField, setNewField] = useState<Partial<ValuationField>>({
    id: '',
    label: '',
    type: 'number',
    price: 0,
    options: [],
  });

  const handleUpdateBasePrice = useCallback((price: string) => {
    const numPrice = parseInt(price) || 0;
    if (numPrice >= 0) {
      updateBasePrice(numPrice);
    }
  }, [updateBasePrice]);

  const handleAddField = useCallback(() => {
    if (!newField.id || !newField.label || newField.price === undefined) {
      alert('请填写完整的字段信息');
      return;
    }
    
    if (valuationConfig.fields.some((f) => f.id === newField.id)) {
      alert('字段ID已存在');
      return;
    }
    
    const fieldToAdd: ValuationField = {
      id: newField.id,
      label: newField.label,
      type: newField.type || 'number',
      price: newField.price,
      options: newField.options,
    };
    
    addValuationField(fieldToAdd);
    setNewField({ id: '', label: '', type: 'number', price: 0, options: [] });
    setShowAddField(false);
  }, [newField, valuationConfig.fields, addValuationField]);

  const handleDeleteField = useCallback((id: string) => {
    if (window.confirm('确定要删除这个字段吗？删除后可能影响计算逻辑。')) {
      deleteValuationField(id);
    }
  }, [deleteValuationField]);

  const handleResetToDefault = useCallback(() => {
    if (window.confirm('确定要重置为默认配置吗？所有自定义配置将丢失。')) {
      resetToDefault();
    }
  }, [resetToDefault]);

  const addOption = useCallback(() => {
    setNewField((prev) => ({
      ...prev,
      options: [...(prev.options || []), { label: '', value: 0 }],
    }));
  }, []);

  const updateOption = useCallback((index: number, key: 'label' | 'value', value: string | number) => {
    setNewField((prev) => {
      const options = [...(prev.options || [])];
      options[index] = { ...options[index], [key]: value };
      return { ...prev, options };
    });
  }, []);

  const removeOption = useCallback((index: number) => {
    setNewField((prev) => {
      const options = [...(prev.options || [])];
      options.splice(index, 1);
      return { ...prev, options };
    });
  }, []);

  const handleTypeChange = useCallback((type: string) => {
    if (isValidFieldType(type)) {
      setNewField((prev) => ({ ...prev, type }));
    }
  }, []);

  const fieldType = newField.type || 'number';

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">基础底价设置</h3>
        <div className="flex items-center gap-3">
          <input
            type="number"
            min="0"
            className="border border-gray-300 rounded-md px-3 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={valuationConfig.basePrice}
            onChange={(e) => handleUpdateBasePrice(e.target.value)}
          />
          <span className="text-gray-600">元</span>
        </div>
      </div>
      
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">估价字段配置</h3>
          <button
            onClick={() => setShowAddField(!showAddField)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            添加字段
          </button>
        </div>
        
        {showAddField && (
          <div className="mb-4 p-4 border border-gray-300 rounded-md bg-gray-50">
            <h4 className="font-medium mb-3">新增字段</h4>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="字段ID（唯一标识）"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={newField.id || ''}
                onChange={(e) => setNewField((prev) => ({ ...prev, id: e.target.value }))}
              />
              <input
                type="text"
                placeholder="显示名称"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={newField.label || ''}
                onChange={(e) => setNewField((prev) => ({ ...prev, label: e.target.value }))}
              />
              <select
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={fieldType}
                onChange={(e) => handleTypeChange(e.target.value)}
              >
                <option value="number">数字输入</option>
                <option value="boolean">是/否选择</option>
                <option value="select">下拉选择</option>
              </select>
              <input
                type="number"
                placeholder="单价/权重"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={newField.price ?? 0}
                onChange={(e) => setNewField((prev) => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
              />
              
              {fieldType === 'select' && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="font-medium text-sm">选项配置</label>
                    <button
                      onClick={addOption}
                      className="text-blue-600 hover:text-blue-700 text-sm"
                    >
                      + 添加选项
                    </button>
                  </div>
                  {newField.options?.map((option, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="选项名称"
                        className="flex-1 border border-gray-300 rounded px-2 py-1"
                        value={option.label}
                        onChange={(e) => updateOption(index, 'label', e.target.value)}
                      />
                      <input
                        type="number"
                        placeholder="价值"
                        className="w-24 border border-gray-300 rounded px-2 py-1"
                        value={option.value}
                        onChange={(e) => updateOption(index, 'value', parseInt(e.target.value) || 0)}
                      />
                      <button
                        onClick={() => removeOption(index)}
                        className="text-red-600 hover:text-red-700 px-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="flex gap-2">
                <button
                  onClick={handleAddField}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
                >
                  确认添加
                </button>
                <button
                  onClick={() => setShowAddField(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        )}
        
        <div className="space-y-2">
          {valuationConfig.fields.map((field) => (
            <div key={field.id} className="p-4 border border-gray-200 rounded-md">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-medium">{field.label}</div>
                  <div className="text-sm text-gray-600 mt-1">
                    ID: {field.id} | 类型: {field.type} | 单价: {field.price}元
                  </div>
                  {field.options && field.options.length > 0 && (
                    <div className="text-sm text-gray-600 mt-1">
                      选项: {field.options.map((opt) => `${opt.label}(${opt.value})`).join(', ')}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleDeleteField(field.id)}
                  className="text-red-600 hover:text-red-700 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="pt-4 border-t border-gray-200">
        <button
          onClick={handleResetToDefault}
          className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-md font-medium"
        >
          重置为默认配置
        </button>
      </div>
    </div>
  );
};

export const ModelEditor = memo(ModelEditorComponent);
