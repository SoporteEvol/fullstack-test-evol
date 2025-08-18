export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  tags: string[];
  dueDate: string; // ISO string
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:3001/api";

export interface TaskFilters {
  completed?: string;
  dueDate?: string;
  sortBy?: string;
  sortOrder?: string;
}

function buildQueryString(filters: TaskFilters): string {
  const params = new URLSearchParams();
  if (filters.completed) params.append("completed", filters.completed);
  if (filters.dueDate) params.append("dueDate", filters.dueDate);
  if (filters.sortBy) params.append("sortBy", filters.sortBy);
  if (filters.sortOrder) params.append("sortOrder", filters.sortOrder);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export async function fetchTasks(filters: TaskFilters = {}): Promise<Task[]> {
  const query = buildQueryString(filters);
  const res = await fetch(`${API_URL}/tasks${query}`);
  if (res.status === 404) return [];
  if (!res.ok) throw new Error("Error al obtener tareas");
  return await res.json();
}

export async function createTask(data: Partial<Task>): Promise<Task> {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al crear tarea");
  return await res.json();
}

export async function updateTask(
  id: number,
  data: Partial<Task>
): Promise<Task> {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al actualizar tarea");
  return await res.json();
}

export async function deleteTask(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Error al eliminar tarea");
}
