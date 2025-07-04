interface Props {
  label: string
  type?: BadgeType
}

type BadgeType = "success" | "warning" | "error" | "info" | "default";

const badgeStyles = {
  success: "bg-green-100 text-green-800 border border-green-200",
  warning: "bg-yellow-100 text-yellow-800 border border-yellow-200",
  error: "bg-red-100 text-red-800 border border-red-200",
  info: "bg-blue-100 text-blue-800 border border-blue-200",
  default: "bg-white text-gray-700 border border-gray-200",
};

export function Badge ({ label, type = "default" }: Props) {

  const typeColor = badgeStyles[type] ?? badgeStyles.default;
  return (
    <span className={`${typeColor} shadow inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wider`}>
      {label}
    </span>
  )
}