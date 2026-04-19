import { memo, useCallback } from 'react';
import { useStore } from '../store/useStore';
import { useTabs, useSearch } from '../hooks';
import { Copy, Search, Trash2 } from 'lucide-react';
import { ScriptCategory } from '../types';

interface ScriptPanelProps {
  onCopy: (text: string) => void;
}

const ScriptPanelComponent = ({ onCopy }: ScriptPanelProps) => {
  const { scriptCategories, isEditMode, deleteScript } = useStore();
  const { activeTabId, setActiveTabId } = useTabs<ScriptCategory>(scriptCategories);
  const activeCategory = scriptCategories.find((cat) => cat.id === activeTabId);
  const { searchQuery, setSearchQuery, filteredItems: filteredScripts } = useSearch(
    activeCategory?.scripts || []
  );

  const handleCopyScript = useCallback((text: string) => {
    onCopy(text);
  }, [onCopy]);

  const handleDeleteScript = useCallback((scriptId: string) => {
    if (window.confirm('确定要删除这条话术吗？')) {
      deleteScript(activeTabId, scriptId);
    }
  }, [deleteScript, activeTabId]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">话术快捷回复</h2>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="搜索话术..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {scriptCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveTabId(category.id)}
            className={`px-4 py-2 rounded-md font-medium whitespace-nowrap transition-colors ${
              activeTabId === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredScripts.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            {searchQuery ? '没有找到匹配的话术' : '暂无话术'}
          </div>
        ) : (
          filteredScripts.map((script) => (
            <div
              key={script.id}
              className="border border-gray-200 rounded-md p-4 hover:border-blue-400 transition-colors group relative"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-gray-700 flex-1">{script.text}</p>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopyScript(script.text)}
                    className="text-blue-600 hover:text-blue-700 p-1"
                    title="复制"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  
                  {isEditMode && (
                    <button
                      onClick={() => handleDeleteScript(script.id)}
                      className="text-red-600 hover:text-red-700 p-1"
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              
              {script.tags && script.tags.length > 0 && (
                <div className="flex gap-2 mt-2">
                  {script.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export const ScriptPanel = memo(ScriptPanelComponent);
