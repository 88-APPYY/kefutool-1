import { useEffect, useState, memo, useCallback, useMemo } from 'react';
import { CheckCircle, XCircle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  duration?: number;
  onClose: () => void;
}

const ToastComponent = ({ message, type, duration = 2000, onClose }: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icon = useMemo(() => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'error':
        return <XCircle className="w-5 h-5" />;
      case 'info':
      default:
        return <Info className="w-5 h-5" />;
    }
  }, [type]);

  const colorClass = useMemo(() => {
    switch (type) {
      case 'success':
        return 'bg-green-500';
      case 'error':
        return 'bg-red-500';
      case 'info':
      default:
        return 'bg-blue-500';
    }
  }, [type]);

  return (
    <div className={`fixed top-4 right-4 ${colorClass} text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-slide-in`}>
      {icon}
      <span>{message}</span>
    </div>
  );
};

export const Toast = memo(ToastComponent);

export const useToast = () => {
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    setToast({ message, type });
  }, []);

  const handleClose = useCallback(() => {
    setToast(null);
  }, []);

  const ToastComponent = useMemo(() => {
    if (!toast) return null;
    return <Toast message={toast.message} type={toast.type} onClose={handleClose} />;
  }, [toast, handleClose]);

  return { showToast, ToastComponent };
};
