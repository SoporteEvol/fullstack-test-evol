import React from "react";

interface ConfirmModalProps {
  visible: boolean;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  visible,
  title = "¿Estás seguro?",
  message = "",
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  loading = false,
  onConfirm,
  onCancel,
  children,
}) => {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-gray-900 border border-gray-700 rounded-xl shadow-lg p-6 max-w-sm w-full text-center animate-fade-in">
        <h3 className="text-lg font-bold mb-2 text-gray-100">{title}</h3>
        {message && <p className="text-gray-400 mb-4">{message}</p>}
        {children ? (
          children
        ) : (
          <div className="flex justify-center gap-4">
            <button
              className="px-4 py-2 rounded bg-gray-700 text-gray-100 hover:bg-gray-600 transition"
              onClick={onCancel}
              disabled={loading}
            >
              {cancelText}
            </button>
            <button
              className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
              onClick={onConfirm}
              disabled={loading}
            >
              {confirmText}
            </button>
          </div>
        )}
      </div>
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

export default ConfirmModal;
