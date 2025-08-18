import React from "react";

export interface TaskFilters {
  completed?: string;
  dueDate?: string;
  sortBy?: string;
  sortOrder?: string;
}

interface Props {
  filters: TaskFilters;
  onChange: (filters: TaskFilters) => void;
}

const TaskFiltersComponent: React.FC<Props> = ({ filters, onChange }) => {
  return (
    <form
      className="flex flex-wrap gap-4 mb-6 items-end"
      onSubmit={(e) => e.preventDefault()}
    >
      <div>
        <label className="block text-gray-300 mb-1">Estado</label>
        <select
          className="bg-gray-800 text-gray-100 border border-gray-700 rounded px-3 py-2"
          value={filters.completed ?? ""}
          onChange={(e) => onChange({ ...filters, completed: e.target.value })}
        >
          <option value="">Todos</option>
          <option value="true">Completadas</option>
          <option value="false">Pendientes</option>
        </select>
      </div>
      <div>
        <label className="block text-gray-300 mb-1">Fecha límite</label>
        <input
          type="date"
          className="bg-gray-800 text-gray-100 border border-gray-700 rounded px-3 py-2"
          value={filters.dueDate ?? ""}
          onChange={(e) => onChange({ ...filters, dueDate: e.target.value })}
        />
      </div>
      <div>
        <label className="block text-gray-300 mb-1">Ordenar por</label>
        <select
          className="bg-gray-800 text-gray-100 border border-gray-700 rounded px-3 py-2"
          value={filters.sortBy ?? "createdAt"}
          onChange={(e) => onChange({ ...filters, sortBy: e.target.value })}
        >
          <option value="createdAt">Fecha de creación</option>
          <option value="dueDate">Fecha límite</option>
          <option value="title">Título</option>
          <option value="completed">Estado</option>
        </select>
      </div>
      <div>
        <label className="block text-gray-300 mb-1">Dirección</label>
        <select
          className="bg-gray-800 text-gray-100 border border-gray-700 rounded px-3 py-2"
          value={filters.sortOrder ?? "DESC"}
          onChange={(e) => onChange({ ...filters, sortOrder: e.target.value })}
        >
          <option value="DESC">Descendente</option>
          <option value="ASC">Ascendente</option>
        </select>
      </div>
    </form>
  );
};

export default TaskFiltersComponent;
