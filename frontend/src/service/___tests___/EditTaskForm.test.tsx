import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { EditTaskForm } from "../../components/Tasks/EditTaskForm";
import * as taskApi from "../../service/tasks/TaskApi";
import '@testing-library/jest-dom';

jest.mock("../../service/tasks/TaskApi", () => ({
  useUpdateTaskMutation: jest.fn(() => [jest.fn(() => Promise.resolve())]),
}));

const task = {
  id: 1,
  title: "Tarea de prueba",
  description: "Descripción prueba",
  completed: false,
  tags: ["tag1"],
  dueDate: "2025-07-01T00:00:00.000Z",
};

const allTags = ["tag1", "tag2", "tag3"];

describe("EditTaskForm", () => {
  it("muestra el botón Editar", () => {
    render(<EditTaskForm task={task} allTags={allTags} />);
    expect(screen.getByText("Editar")).toBeInTheDocument();
  });

  it("abre el modal al hacer click en Editar", () => {
    render(<EditTaskForm task={task} allTags={allTags} />);
    fireEvent.click(screen.getByText("Editar"));
    expect(screen.getByText("Editar Tarea")).toBeInTheDocument();
    expect(screen.getByDisplayValue(task.title)).toBeInTheDocument();
  });

  it("cierra el modal al hacer click en Cancelar", () => {
    render(<EditTaskForm task={task} allTags={allTags} />);
    fireEvent.click(screen.getByText("Editar"));
    fireEvent.click(screen.getByText("Cancelar"));
    expect(screen.queryByText("Editar Tarea")).not.toBeInTheDocument();
  });

  it("envía el formulario al hacer click en Guardar", async () => {
    const mockUpdate = jest.fn(() => Promise.resolve());
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    jest.spyOn(taskApi, "useUpdateTaskMutation").mockReturnValue([mockUpdate] as any);

    render(<EditTaskForm task={task} allTags={allTags} />);
    fireEvent.click(screen.getByText("Editar"));

    fireEvent.change(screen.getByLabelText(/Título/i), { target: { value: "Nueva tarea" } });
    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() => {
      expect(mockUpdate).toHaveBeenCalled();
    });
  });
});
