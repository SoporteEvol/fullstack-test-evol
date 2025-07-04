export interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  tags: string[]
  dueDate: string
}

export type FilterType = 'Todos' | 'Pendientes' | 'Completados'
export type OrderType = 'Recientes' | 'Antiguos'
