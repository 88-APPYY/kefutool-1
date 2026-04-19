import { useState, useCallback, memo } from 'react';
import { X } from 'lucide-react';
import { ScriptManager } from './ScriptManager';
import { ModelEditor } from './ModelEditor';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'scripts' | 'model';

const SettingsModalComponent = ({ isOpen, onClose }: SettingsModalProps) => {
  const [activeTab, setActiveTab] = useState<TabType>('scripts');

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">设置</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex gap-4 px-6 pt-4 border-b border-gray-200">
          <button
            onClick={() => handleTabChange('scripts')}
            className={`pb-3 px-2 font-medium transition-colors ${
              activeTab === 'scripts'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            话术管理
          </button>
          <button
            onClick={() => handleTabChange('model')}
            className={`pb-3 px-2 font-medium transition-colors ${
              activeTab === 'model'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            估价模型配置
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'scripts' ? <ScriptManager /> : <ModelEditor />}
        </div>
      </div>
    </div>
  );
};

export const SettingsModal = memo(SettingsModalComponent);
