import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  type Task,
  type TaskFilters,
} from "../services/taskService";

export interface TasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  filters: TaskFilters;
}

function loadFilters(): TaskFilters {
  try {
    const raw = localStorage.getItem("tasksFilters");
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    completed: "",
    dueDate: "",
    sortBy: "createdAt",
    sortOrder: "DESC",
  };
}

const initialState: TasksState = {
  tasks: [],
  loading: false,
  error: null,
  filters: loadFilters(),
};

export const fetchTasksThunk = createAsyncThunk(
  "tasks/fetchTasks",
  async (filters: TaskFilters, { rejectWithValue }) => {
    try {
      return await fetchTasks(filters);
    } catch {
      return rejectWithValue("Error al obtener tareas");
    }
  }
);

export const createTaskThunk = createAsyncThunk(
  "tasks/createTask",
  async (data: Partial<Task>, { rejectWithValue }) => {
    try {
      return await createTask(data);
    } catch {
      return rejectWithValue("Error al crear tarea");
    }
  }
);

export const updateTaskThunk = createAsyncThunk(
  "tasks/updateTask",
  async (
    { id, data }: { id: number; data: Partial<Task> },
    { rejectWithValue }
  ) => {
    try {
      return await updateTask(id, data);
    } catch {
      return rejectWithValue("Error al actualizar tarea");
    }
  }
);

export const deleteTaskThunk = createAsyncThunk(
  "tasks/deleteTask",
  async (id: number, { rejectWithValue }) => {
    try {
      await deleteTask(id);
      return id;
    } catch {
      return rejectWithValue("Error al eliminar tarea");
    }
  }
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<TaskFilters>) {
      state.filters = action.payload;
      try {
        localStorage.setItem("tasksFilters", JSON.stringify(action.payload));
      } catch {}
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    setTasks(state, action: PayloadAction<Task[]>) {
      state.tasks = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasksThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasksThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasksThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.tasks = [];
      })
      .addCase(createTaskThunk.fulfilled, (state, action) => {
        state.tasks = [action.payload, ...state.tasks];
      })
      .addCase(updateTaskThunk.fulfilled, (state, action) => {
        state.tasks = state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        );
      })
      .addCase(deleteTaskThunk.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      });
  },
});

export const { setFilters, setError, setTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
