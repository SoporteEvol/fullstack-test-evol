import { useState } from "react";
import { format } from "@formkit/tempo";
import { Badge } from "../ui/Barge";
import { SimpleBadge } from "../ui/SimpleBadge";
import { DeleteTaskModal } from "./DeleteTask";
import { EditTaskForm } from "./EditTaskForm";
import { Checkbox } from "../ui/Checkbox";
import type { Task } from "../../types";
import { useUpdateTaskMutation } from "../../service/tasks/TaskApi";

export function Task ({ task }: { task: Task }) {
  const [isCompleted, setIsCompleted] = useState(task.completed);
  const [updateTask] = useUpdateTaskMutation()


  const handleToggleCompleted = (checked: boolean) => {
    setIsCompleted(checked);
    updateTask({
      id: task.id,
      completed: checked,
    });
  };

  const tags = [
    "Trabajo",
    "Personal",
    "Urgente",
    "Hogar",
    "Compras",
    "Viajes",
    "Cine",
  ];

  return (
    <div
      className={`bg-white rounded-xl shadow-md p-6 w-full flex gap-3 transition-opacity ${isCompleted ? "opacity-60" : "opacity-100"
        }`}
    >
      <Checkbox checked={isCompleted} onChange={handleToggleCompleted} />
      <div className="flex flex-col w-full">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h2
              className={`text-xl font-bold text-gray-800 ${isCompleted ? "line-through" : ""
                }`}
            >
              {task.title}
            </h2>
            <p>{task.description}</p>
          </div>
          <div className={`${isCompleted ? 'pointer-events-none' : ''} flex gap-2`}>
            <EditTaskForm task={task} allTags={tags} />
            <DeleteTaskModal taskTitle={task.title} id={task.id} />
          </div>
        </div>
        <div className="flex gap-3 items-center">
          <div className="mt-2 text-gray-500">
            {format(task.dueDate, "DD/MM/YYYY")}
          </div>
          <SimpleBadge isCompleted={isCompleted} />
          {
            task.tags.map((tag) => (
              <Badge key={tag} label={tag} />
            ))
          }
        </div>
      </div>
    </div>
  );
}
