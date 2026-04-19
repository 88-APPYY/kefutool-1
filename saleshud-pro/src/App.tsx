import { useState, useCallback, memo } from 'react';
import { useStore } from './store/useStore';
import { Settings, Power, PowerOff } from 'lucide-react';
import { ValuationCalculator } from './components/ValuationCalculator';
import { ScriptPanel } from './components/ScriptPanel';
import { SettingsModal } from './components/SettingsModal';
import { useToast } from './components/Toast';

const AppComponent = () => {
  const { isEditMode, toggleEditMode } = useStore();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { showToast, ToastComponent } = useToast();

  const handleCloseSettings = useCallback(() => {
    setIsSettingsOpen(false);
  }, []);

  const handleOpenSettings = useCallback(() => {
    setIsSettingsOpen(true);
  }, []);

  const handleCopy = useCallback((text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast('已复制到剪贴板', 'success');
    }).catch(() => {
      showToast('复制失败', 'error');
    });
  }, [showToast]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {ToastComponent}
      
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">
              SalesHUD Pro
            </h1>
            
            <div className="flex items-center gap-4">
              <button
                onClick={toggleEditMode}
                className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${
                  isEditMode
                    ? 'bg-orange-600 hover:bg-orange-700 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                {isEditMode ? (
                  <>
                    <PowerOff className="w-5 h-5" />
                    编辑模式
                  </>
                ) : (
                  <>
                    <Power className="w-5 h-5" />
                    工作模式
                  </>
                )}
              </button>
              
              <button
                onClick={handleOpenSettings}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors"
              >
                <Settings className="w-5 h-5" />
                设置
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ValuationCalculator onCopy={handleCopy} />
          <ScriptPanel onCopy={handleCopy} />
        </div>
      </main>
      
      <SettingsModal isOpen={isSettingsOpen} onClose={handleCloseSettings} />
      
      <footer className="mt-12 py-6 text-center text-gray-600 text-sm">
        <p>SalesHUD Pro v2.0 - 专业销售辅助工具</p>
      </footer>
    </div>
  );
};

const App = memo(AppComponent);

export default App;
