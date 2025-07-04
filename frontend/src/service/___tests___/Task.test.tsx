import { render, screen, fireEvent } from "@testing-library/react";
import { Task } from "../../components/Tasks/Task";
import * as taskApi from "../../service/tasks/TaskApi";
import '@testing-library/jest-dom';

jest.mock("../../service/tasks/TaskApi", () => ({
  useUpdateTaskMutation: jest.fn(() => [jest.fn()]),
  useDeleteTaskMutation: jest.fn(() => [jest.fn()]),
}));

const taskMock = {
  id: 1,
  title: "Tarea prueba",
  description: "Descripción de prueba",
  completed: false,
  tags: ["Urgente", "Trabajo"],
  dueDate: "2025-07-01T00:00:00.000Z",
};

describe("Task", () => {
  it("renderiza título, descripción y fecha", () => {
    render(<Task task={taskMock} />);
    expect(screen.getByText(taskMock.title)).toBeInTheDocument();
    expect(screen.getByText(taskMock.description)).toBeInTheDocument();
    expect(screen.getByText(/30\/06\/2025/)).toBeInTheDocument();
  });

  it("muestra los tags", () => {
    render(<Task task={taskMock} />);
    taskMock.tags.forEach(tag => {
      expect(screen.getByText(tag)).toBeInTheDocument();
    });
  });

  it("togglea completado y llama updateTask", () => {
    const mockUpdate = jest.fn();
    (taskApi.useUpdateTaskMutation as jest.Mock).mockReturnValue([mockUpdate]);

    render(<Task task={taskMock} />);

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();

    fireEvent.click(checkbox);

    expect(mockUpdate).toHaveBeenCalledWith({ id: taskMock.id, completed: true });
  });

  it("muestra botón Editar y Eliminar", () => {
    render(<Task task={taskMock} />);
    expect(screen.getByText("Editar")).toBeInTheDocument();
    expect(screen.getByText("Eliminar")).toBeInTheDocument();
  });
});
