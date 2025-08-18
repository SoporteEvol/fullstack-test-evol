import TaskList from "../components/TaskList";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import {
  fetchTasksThunk,
  createTaskThunk,
  setFilters,
} from "../store/tasksSlice";
import CreateTaskModal, {
  type CreateTaskValues,
} from "../components/CreateTaskModal";
import Toast from "../components/Toast";
import React from "react";
import TaskFiltersComponent from "../components/TaskFilters";

const Tasks: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const { tasks, loading, error, filters } = useAppSelector(
    (state) => state.tasks
  );

  React.useEffect(() => {
    dispatch(fetchTasksThunk(filters));
  }, [dispatch, filters]);

  const handleCreate = async (
    values: CreateTaskValues,
    { resetForm }: { resetForm: () => void }
  ) => {
    try {
      await dispatch(createTaskThunk(values)).unwrap();
      setToast("Tarea creada correctamente.");
      setModalOpen(false);
      resetForm();
    } catch {
      setToast("Error al crear tarea");
    } finally {
      setTimeout(() => setToast(null), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex justify-center pt-12">
      <div className="w-full max-w-xl mx-auto bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-100 text-center">
            Tareas
          </h2>
          <button
            className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition font-semibold"
            onClick={() => setModalOpen(true)}
          >
            Crear tarea
          </button>
        </div>
        <TaskFiltersComponent
          filters={filters}
          onChange={(f) => dispatch(setFilters(f))}
        />
        {error ? (
          <div className="text-center py-8 text-red-500">{error}</div>
        ) : (
          <TaskList tasks={tasks} setTasks={() => {}} />
        )}
      </div>
      <CreateTaskModal
        visible={modalOpen}
        loading={loading}
        onCreate={handleCreate}
        onCancel={() => setModalOpen(false)}
      />
      <Toast
        message={toast ?? ""}
        visible={!!toast}
        onClose={() => setToast(null)}
      />
    </div>
  );
};

export default Tasks;
