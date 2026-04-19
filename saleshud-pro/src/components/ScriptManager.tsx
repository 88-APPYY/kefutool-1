import { useState, useCallback, memo, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { useTabs } from '../hooks';
import { ScriptCategory } from '../types';

const ScriptManagerComponent = () => {
  const {
    scriptCategories,
    addScriptCategory,
    editScriptCategory,
    deleteScriptCategory,
    addScript,
    editScript,
    deleteScript,
  } = useStore();

  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingCategoryName, setEditingCategoryName] = useState('');
  
  const [newScriptText, setNewScriptText] = useState('');
  const [newScriptTags, setNewScriptTags] = useState('');
  
  const { activeTabId: selectedCategoryId, setActiveTabId: setSelectedCategoryId } = useTabs<ScriptCategory>(scriptCategories);

  useEffect(() => {
    if (scriptCategories.length > 0 && !scriptCategories.find(cat => cat.id === selectedCategoryId)) {
      setSelectedCategoryId(scriptCategories[0].id);
    }
  }, [scriptCategories, selectedCategoryId, setSelectedCategoryId]);

  const handleAddCategory = useCallback(() => {
    if (!newCategoryName.trim()) {
      alert('分类名称不能为空');
      return;
    }
    
    if (scriptCategories.some((cat) => cat.name === newCategoryName.trim())) {
      alert('分类名称已存在');
      return;
    }
    
    addScriptCategory({ name: newCategoryName.trim(), scripts: [] });
    setNewCategoryName('');
  }, [newCategoryName, scriptCategories, addScriptCategory]);

  const handleEditCategory = useCallback((id: string) => {
    if (!editingCategoryName.trim()) {
      alert('分类名称不能为空');
      return;
    }
    
    editScriptCategory(id, editingCategoryName.trim());
    setEditingCategoryId(null);
    setEditingCategoryName('');
  }, [editingCategoryName, editScriptCategory]);

  const handleDeleteCategory = useCallback((id: string) => {
    if (window.confirm('确定要删除这个分类及其所有话术吗？')) {
      deleteScriptCategory(id);
      if (selectedCategoryId === id) {
        const remainingCategories = scriptCategories.filter(cat => cat.id !== id);
        if (remainingCategories.length > 0) {
          setSelectedCategoryId(remainingCategories[0].id);
        }
      }
    }
  }, [deleteScriptCategory, selectedCategoryId, scriptCategories, setSelectedCategoryId]);

  const handleAddScript = useCallback(() => {
    if (!newScriptText.trim()) {
      alert('话术内容不能为空');
      return;
    }
    
    const tags = newScriptTags.split(',').map((tag) => tag.trim()).filter(Boolean);
    addScript(selectedCategoryId, { text: newScriptText.trim(), tags });
    setNewScriptText('');
    setNewScriptTags('');
  }, [newScriptText, newScriptTags, selectedCategoryId, addScript]);

  const handleDeleteScript = useCallback((scriptId: string) => {
    if (window.confirm('确定要删除这条话术吗？')) {
      deleteScript(selectedCategoryId, scriptId);
    }
  }, [deleteScript, selectedCategoryId]);

  const startEditCategory = useCallback((id: string, name: string) => {
    setEditingCategoryId(id);
    setEditingCategoryName(name);
  }, []);

  const cancelEditCategory = useCallback(() => {
    setEditingCategoryId(null);
    setEditingCategoryName('');
  }, []);

  const selectedCategory = scriptCategories.find((cat) => cat.id === selectedCategoryId);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">分类管理</h3>
        
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="新分类名称"
            className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
          />
          <button
            onClick={handleAddCategory}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            添加分类
          </button>
        </div>
        
        <div className="space-y-2">
          {scriptCategories.map((category) => (
            <div key={category.id} className="flex items-center gap-2 p-3 border border-gray-200 rounded-md">
              {editingCategoryId === category.id ? (
                <>
                  <input
                    type="text"
                    className="flex-1 border border-gray-300 rounded px-2 py-1"
                    value={editingCategoryName}
                    onChange={(e) => setEditingCategoryName(e.target.value)}
                  />
                  <button
                    onClick={() => handleEditCategory(category.id)}
                    className="text-green-600 hover:text-green-700 px-2"
                  >
                    保存
                  </button>
                  <button
                    onClick={cancelEditCategory}
                    className="text-gray-600 hover:text-gray-700 px-2"
                  >
                    取消
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1 font-medium">{category.name}</span>
                  <span className="text-sm text-gray-500">({category.scripts.length}条)</span>
                  <button
                    onClick={() => startEditCategory(category.id, category.name)}
                    className="text-blue-600 hover:text-blue-700 p-1"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="text-red-600 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3">话术管理</h3>
        
        {scriptCategories.length > 0 && (
          <>
            <select
              className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedCategoryId}
              onChange={(e) => setSelectedCategoryId(e.target.value)}
            >
              {scriptCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            
            <div className="space-y-3 mb-4">
              <textarea
                placeholder="话术内容"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                value={newScriptText}
                onChange={(e) => setNewScriptText(e.target.value)}
              />
              <input
                type="text"
                placeholder="标签（用逗号分隔）"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={newScriptTags}
                onChange={(e) => setNewScriptTags(e.target.value)}
              />
              <button
                onClick={handleAddScript}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                添加话术
              </button>
            </div>
            
            <div className="space-y-2">
              {selectedCategory?.scripts.map((script) => (
                <div key={script.id} className="p-3 border border-gray-200 rounded-md">
                  <div className="flex items-start justify-between gap-2">
                    <p className="flex-1 text-sm">{script.text}</p>
                    <button
                      onClick={() => handleDeleteScript(script.id)}
                      className="text-red-600 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {script.tags && script.tags.length > 0 && (
                    <div className="flex gap-2 mt-2">
                      {script.tags.map((tag, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const ScriptManager = memo(ScriptManagerComponent);
