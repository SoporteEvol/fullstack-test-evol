import { Check } from "./components/svg/Check"
import { Clock } from "./components/svg/Clock"
import { List } from "./components/svg/List"
import { Percent } from "./components/svg/Percent"
import { Card } from "./components/ui/Card"
import { TaskForm } from "./components/Tasks/TaskForm"
import { useGetTasksQuery } from "./service/tasks/TaskApi"
import { useAppDispatch } from "./hooks/useAppDispatch"
import { useEffect, useMemo, useState } from "react"
import { setCounts } from "./service/tasks/tasksSlice"
import { useAppSelector } from "./hooks/useAppSelector"
import { FilterBar } from "./components/Tasks/FilterBar"
import { Task } from "./components/Tasks/Task"
import { useGetTagsQuery } from "./service/TagsApi"
import type { FilterType, OrderType } from "./types"

function App () {
  const { data: tagsData = [] } = useGetTagsQuery();
  const tags = tagsData.map(tag => tag.name);
  const { data: tasks = [] } = useGetTasksQuery()
  const dispatch = useAppDispatch()

  const [filter, setFilter] = useState<FilterType>("Todos");
  const [order, setOrder] = useState<OrderType>("Recientes");

  useEffect(() => {
    if (tasks) {
      const total = tasks.length
      const completed = tasks.filter((task) => task.completed).length
      const incomplete = total - completed
      dispatch(setCounts({ total, completed, incomplete }))
    }
  }, [tasks, dispatch])

  const { totalCount, completedCount, incompleteCount } = useAppSelector(state => state.tasksMetrics)

  const filteredTasks = useMemo(() => {
    let filtered = tasks;

    if (filter === "Pendientes") {
      filtered = tasks.filter(task => !task.completed);
    } else if (filter === "Completados") {
      filtered = tasks.filter(task => task.completed);
    }

    if (order === "Recientes") {
      filtered = filtered.slice().sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());
    } else {
      filtered = filtered.slice().sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
    }

    return filtered;
  }, [tasks, filter, order]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col items-center gap-6">
          <h1 className="text-3xl text-slate-900 font-bold tracking-tight sm:text-center sm:text-4xl">
            Prueba Tecnica Evol
          </h1>
          <section className="flex flex-wrap  w-full justify-between gap-5 mt-5">
            <Card icon={<List />} value={totalCount} label="total" className="bg-blue-100 text-blue-600" />
            <Card icon={<Check />} value={completedCount} label="Completados" className="bg-emerald-100 text-emerald-600" />
            <Card icon={<Clock />} value={incompleteCount} label="Pendientes" className="bg-amber-100 text-amber-600" />
            <Card icon={<Percent />} value={`${Math.round((totalCount - incompleteCount) * 100 / (totalCount))}%`} label="Porcentaje" className="bg-violet-100 text-violet-600" />
          </section>

          <TaskForm tags={tags} />

          <FilterBar filter={filter} setFilter={setFilter} order={order} setOrder={setOrder} />

          {
            filteredTasks && (
              filteredTasks.map((task) => (
                <Task key={task.id} task={task} />
              ))
            )
          }

        </div>
      </div>
    </main>
  )
}

export default App
