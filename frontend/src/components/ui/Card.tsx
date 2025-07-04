
interface Props {
  icon: React.ReactNode
  value: string | number
  label: string
  className?: string
}
export function Card ({ icon, value, label, className }: Props) {
  return (
    <div className="flex grow items-center border-2 border-gray-300 rounded-xl p-6 gap-5 shadow min-w-[200px] hover:shadow-xl transition-all bg-white
    ">
      <div className={`${className} shadow sm:rounded-lg  w-12 h-12 p-2 flex flex-col items-center justify-center`}>
        {icon}
      </div>
      <div className="flex flex-col justify-center ">
        <span className="text-2xl font-semibold">{value}</span>
        <span className="text-xl text-slate-500">{label}</span>
      </div>
    </div>
  )
}