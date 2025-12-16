import { CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react';
import { useEffect } from 'react';

const Toast = ({ message, type = 'info', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'error':
        return <XCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getColorClasses = () => {
    switch (type) {
      case 'success':
        return 'bg-status-online bg-opacity-10 border-status-online text-status-online';
      case 'error':
        return 'bg-status-critical bg-opacity-10 border-status-critical text-status-critical';
      case 'warning':
        return 'bg-status-warning bg-opacity-10 border-status-warning text-status-warning';
      default:
        return 'bg-blue-500 bg-opacity-10 border-blue-500 text-blue-500';
    }
  };

  return (
    <div
      className={`fixed top-20 right-4 z-50 flex items-center space-x-3 px-4 py-3 rounded-lg border ${getColorClasses()} backdrop-blur-sm animate-slide-in-right shadow-lg`}
    >
      {getIcon()}
      <span className="text-sm font-medium text-white">{message}</span>
    </div>
  );
};

export default Toast;
