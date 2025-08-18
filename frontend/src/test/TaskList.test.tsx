import { render, screen } from "@testing-library/react";
import TaskList from "../components/TaskList";
import type { Task } from "../services/taskService";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import store from "../store/store";

function renderWithProvider(ui: React.ReactElement) {
  return render(<Provider store={store}>{ui}</Provider>);
}

describe("TaskList", () => {
  it("muestra el mensaje si no hay tareas", () => {
    renderWithProvider(<TaskList tasks={[]} />);
    expect(screen.getByText(/no hay tareas/i)).toBeInTheDocument();
  });

  it("renderiza las tareas", () => {
    const tasks: Task[] = [
      {
        id: 1,
        title: "Tarea 1",
        description: "Desc 1",
        completed: false,
        tags: ["tag1"],
        dueDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 2,
        title: "Tarea 2",
        description: "Desc 2",
        completed: true,
        tags: ["tag2"],
        dueDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    renderWithProvider(<TaskList tasks={tasks} />);
    expect(screen.getByText("Tarea 1")).toBeInTheDocument();
    expect(screen.getByText("Tarea 2")).toBeInTheDocument();
  });
});
