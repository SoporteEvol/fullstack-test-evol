import React from "react";

interface ToastProps {
  message: string;
  visible: boolean;
  color?: string;
  onClose?: () => void;
}

const Toast: React.FC<ToastProps> = ({
  message,
  visible,
  color = "bg-gray-800",
  onClose,
}) => {
  if (!visible) return null;
  return (
    <div
      className={`fixed top-6 left-1/2 -translate-x-1/2 ${color} text-gray-100 px-5 py-2 rounded shadow-lg border border-gray-700 z-50 animate-fade-in`}
    >
      {message}
      {onClose && (
        <button
          className="ml-4 text-xs text-gray-400 hover:text-white"
          onClick={onClose}
        >
          ×
        </button>
      )}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease;
        }
      `}</style>
    </div>
  );
};

export default Toast;
