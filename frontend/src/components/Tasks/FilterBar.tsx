import { Filter } from "../svg/Filter";
import { Sort } from "../svg/Sort";
import type { FilterType, OrderType } from "../../types";

interface FilterBarProps {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  order: OrderType;
  setOrder: (order: OrderType) => void;
}

export function FilterBar ({ filter, setFilter, order, setOrder }: FilterBarProps) {
  return (
    <div className="flex flex-wrap w-full items-center gap-4 bg-white p-6 rounded-md shadow-sm">
      <div className="flex items-center gap-2 text-gray-700 font-medium">
        <Filter />
        <span>Filtrar:</span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setFilter("Todos")}
          className={`px-3 py-1 rounded-md font-medium ${filter === "Todos"
            ? "bg-black text-white shadow"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
        >
          Todas
        </button>
        <button
          onClick={() => setFilter("Pendientes")}
          className={`px-3 py-1 rounded-md font-medium ${filter === "Pendientes"
            ? "bg-black text-white shadow"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
        >
          Pendientes
        </button>
        <button
          onClick={() => setFilter("Completados")}
          className={`px-3 py-1 rounded-md font-medium ${filter === "Completados"
            ? "bg-black text-white shadow"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
        >
          Completadas
        </button>
      </div>

      <div className="mx-2 text-gray-400">|</div>

      <div className="flex items-center gap-2 text-gray-700 font-medium">
        <Sort />
        <span>Ordenar:</span>
        <select
          value={order}
          onChange={(e) => setOrder(e.target.value as OrderType)}
          className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-black cursor-pointer"
        >
          <option value="Recientes">Más a menos</option>
          <option value="Antiguos">Menos a más</option>
        </select>
      </div>
    </div>
  )
}