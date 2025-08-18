import { useState, useEffect, useCallback } from "react";
import {
  fetchTasks,
  type Task,
  type TaskFilters,
} from "../services/taskService";

export function useTasks(initialFilters: TaskFilters = {}) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TaskFilters>(initialFilters);

  const loadTasks = useCallback(
    async (customFilters?: TaskFilters) => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchTasks(customFilters || filters);
        setTasks(result);
      } catch (err) {
        setError("Error al obtener tareas");
        setTasks([]);
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  useEffect(() => {
    loadTasks();
  }, [filters, loadTasks]);

  return {
    tasks,
    loading,
    error,
    filters,
    setFilters,
    reload: loadTasks,
    setTasks,
  };
}
