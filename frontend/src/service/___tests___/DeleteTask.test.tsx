import { render, screen, fireEvent } from "@testing-library/react";
import '@testing-library/jest-dom';
import { DeleteTaskModal } from "../../components/Tasks/DeleteTask";

const mockDeleteTask = jest.fn();
jest.mock("../../service/tasks/TaskApi", () => ({
  useDeleteTaskMutation: () => [mockDeleteTask],
}));

describe("DeleteTaskModal", () => {
  const taskTitle = "Tarea de prueba";
  const taskId = 42;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("muestra el botón Eliminar", () => {
    render(<DeleteTaskModal taskTitle={taskTitle} id={taskId} />);
    expect(screen.getByText("Eliminar")).toBeInTheDocument();
  });

  it("abre el modal al hacer click en Eliminar", () => {
    render(<DeleteTaskModal taskTitle={taskTitle} id={taskId} />);
    fireEvent.click(screen.getByText("Eliminar"));
    expect(screen.getByText("Confirmar eliminación")).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`¿Estás seguro de eliminar la tarea "${taskTitle}"`))).toBeInTheDocument();
  });

  it("cierra el modal al hacer click en Cancelar", () => {
    render(<DeleteTaskModal taskTitle={taskTitle} id={taskId} />);
    fireEvent.click(screen.getByText("Eliminar"));
    fireEvent.click(screen.getByText("Cancelar"));
    expect(screen.queryByText("Confirmar eliminación")).not.toBeInTheDocument();
  });

  it("llama a deleteTask al confirmar eliminación", () => {
    render(<DeleteTaskModal taskTitle={taskTitle} id={taskId} />);
    fireEvent.click(screen.getByText("Eliminar"));
    fireEvent.click(screen.getByText("Sí, eliminar"));
    expect(mockDeleteTask).toHaveBeenCalledWith(taskId);
  });
});
