import { createContext, useContext, useState, useCallback } from 'react';
import { FiCheck, FiCopy, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const ToastContext = createContext();

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type, exiting: false }]);

    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t));
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 250);
    }, 2000);
  }, []);

  const icons = {
    success: <FiCheckCircle className="text-[var(--text-green)]" size={14} />,
    error: <FiAlertCircle className="text-[var(--text-red)]" size={14} />,
    copy: <FiCopy className="text-[var(--text-cyan)]" size={14} />,
    info: <FiCheck className="text-[var(--text-cyan)]" size={14} />,
  };

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.exiting ? 'exit' : ''}`}>
            {icons[t.type] || icons.success}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
