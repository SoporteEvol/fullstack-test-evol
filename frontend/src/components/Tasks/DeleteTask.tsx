import { useState } from "react";
import { X } from "../svg/X";
import { useDeleteTaskMutation } from "../../service/tasks/TaskApi";

interface DeleteModalProps {
  taskTitle: string;
  id: number
}

export function DeleteTaskModal ({ taskTitle, id }: DeleteModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [deleteTask] = useDeleteTaskMutation();
  const handleDelete = async () => {
    await deleteTask(id);
  }
  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Eliminar
      </button>
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 font-bold"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar modal"
            >
              <X />
            </button>

            <h2 className="text-xl font-bold mb-4">Confirmar eliminación</h2>

            <p className="mb-6">
              ¿Estás seguro de eliminar la tarea "{taskTitle || 'esta tarea'}"?
              Esta acción no se puede deshacer.
            </p>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => handleDelete()}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}