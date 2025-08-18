import { useState } from "react";
import { type Task } from "../services/taskService";
import { useAppDispatch } from "../store/hooks";
import { updateTaskThunk, deleteTaskThunk } from "../store/tasksSlice";
import { Trash } from "lucide-react";
import Toast from "./Toast";
import ConfirmModal from "./ConfirmModal";

interface TaskListProps {
  tasks: Task[];
  setTasks?: React.Dispatch<React.SetStateAction<Task[]>>;
}

const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  const dispatch = useAppDispatch();
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [confirmTask, setConfirmTask] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteTask = async (task: Task) => {
    setDeletingId(task.id);
    try {
      await dispatch(deleteTaskThunk(task.id)).unwrap();
      setToast("Tarea eliminada correctamente.");
      setTimeout(() => setToast(null), 2500);
    } catch (err) {
      setError("Error al eliminar tarea");
    } finally {
      setDeletingId(null);
      setConfirmTask(null);
    }
  };

  const handleToggleCompleted = async (task: Task) => {
    setUpdatingId(task.id);
    try {
      const updated = await dispatch(
        updateTaskThunk({ id: task.id, data: { completed: !task.completed } })
      ).unwrap();
      setToast(
        updated.completed
          ? "¡Tarea marcada como completada!"
          : "Tarea marcada como pendiente."
      );
      setTimeout(() => setToast(null), 2500);
    } catch {
      setError("Error al actualizar tarea");
    } finally {
      setUpdatingId(null);
    }
  };

  if (error)
    return <div className="text-center py-8 text-red-500">{error}</div>;

  return (
    <div className="w-full flex justify-center text-gray-100 relative">
      <Toast
        message={toast ?? ""}
        visible={!!toast}
        onClose={() => setToast(null)}
      />
      <ConfirmModal
        visible={!!confirmTask}
        title="¿Eliminar tarea?"
        message={confirmTask?.title}
        confirmText="Eliminar"
        cancelText="Cancelar"
        loading={!!deletingId}
        onCancel={() => setConfirmTask(null)}
        onConfirm={() => confirmTask && handleDeleteTask(confirmTask)}
      />
      {tasks.length === 0 ? (
        <div className="text-center text-gray-500">No hay tareas.</div>
      ) : (
        <ul className="mx-auto w-full max-w-lg list-none p-0 space-y-5">
          {tasks.map((task) => {
            const due = new Date(task.dueDate).toLocaleDateString();
            return (
              <li
                key={task.id}
                className="bg-gray-900 rounded-xl p-5 border border-gray-700 shadow flex flex-col gap-3 transition-all duration-200 hover:border-gray-500"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      disabled={updatingId === task.id}
                      onChange={() => handleToggleCompleted(task)}
                      className={`mt-1 h-5 w-5 accent-gray-600 cursor-pointer ${
                        updatingId === task.id ? "opacity-60" : ""
                      }`}
                    />
                    <div>
                      <div
                        className={`font-semibold text-base md:text-lg ${
                          task.completed
                            ? "text-gray-500 line-through"
                            : "text-gray-100"
                        }`}
                      >
                        {task.title}
                      </div>
                      <div
                        className={`text-sm ${
                          task.completed
                            ? "text-gray-600 line-through"
                            : "text-gray-400"
                        }`}
                      >
                        {task.description}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs md:text-sm text-gray-500 whitespace-nowrap mr-2">
                      {due}
                    </span>
                    <button
                      title="Eliminar tarea"
                      disabled={deletingId === task.id}
                      onClick={() => setConfirmTask(task)}
                      className={`p-1 rounded hover:bg-gray-700 transition ${
                        deletingId === task.id
                          ? "opacity-60 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      <Trash
                        size={20}
                        className="text-gray-400 hover:text-red-500"
                      />
                    </button>
                  </div>
                </div>
                {task.tags?.length ? (
                  <div className="flex flex-wrap gap-2 pl-8 md:pl-11">
                    {task.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full text-xs bg-gray-700 text-gray-200 border border-gray-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
