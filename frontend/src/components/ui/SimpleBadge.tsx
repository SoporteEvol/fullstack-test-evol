interface Props {
  isCompleted: boolean
  isTag?: boolean
}

export function SimpleBadge ({ isCompleted }: Props) {
  return (
    <span className={`${isCompleted ? 'bg-green-100 text-green-800  border border-green-200' : 'bg-white text-gray-700  border border-gray-200'} shadow inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wider`}>
      {isCompleted ? 'Completado' : 'Pendiente'}
    </span>
  )
}