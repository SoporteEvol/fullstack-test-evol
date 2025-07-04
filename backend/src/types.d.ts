/* eslint-disable prettier/prettier */
export interface ITask {
  title: string;
  description: string;
  completed: boolean;
  tags: string[];
  dueDate: Date;
}

export interface GetTasksFilters {
  completed?: boolean;
  dueDate?: Date;
}
