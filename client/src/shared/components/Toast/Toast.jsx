import { useState, useEffect, useContext } from 'react';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

import { ToastContext } from './ToastContext';

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const styles = {
  success: 'bg-green-900/90 border-green-500 text-green-200',
  error: 'bg-red-900/90 border-red-500 text-red-200',
  warning: 'bg-yellow-900/90 border-yellow-500 text-yellow-200',
  info: 'bg-blue-900/90 border-blue-500 text-blue-200',
};

// 💡 NEW: Self-contained item that safely hosts its own lifecycle hooks
const ToastItem = ({ id, message, type, duration, onRemove }) => {
  const Icon = icons[type];

  useEffect(() => {
    const timer = setTimeout(() => onRemove(id), duration);
    return () => clearTimeout(timer);
  }, [id, duration, onRemove]);

  return (
    <div
      className={`
        ${styles[type]}
        flex items-center gap-3 px-4 py-3 rounded-lg border
        shadow-lg min-w-[300px] max-w-[400px]
        animate-slide-in
      `}
    >
      <Icon size={20} />
      <p className="flex-1 text-sm">{message}</p>
      <button
        onClick={() => onRemove(id)}
        className="text-current opacity-70 hover:opacity-100"
      >
        <X size={16} />
      </button>
    </div>
  );
};

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info', duration = 5000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type, duration }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const toast = {
    success: (message) => addToast(message, 'success'),
    error: (message) => addToast(message, 'error'),
    warning: (message) => addToast(message, 'warning'),
    info: (message) => addToast(message, 'info'),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toasts.map((toastItem) => (
          <ToastItem 
            key={toastItem.id} 
            {...toastItem} 
            onRemove={removeToast} 
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
};
export { ToastProvider };
