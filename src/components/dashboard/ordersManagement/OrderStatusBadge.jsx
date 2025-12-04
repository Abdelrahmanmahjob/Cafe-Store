import { ORDER_STATUSES, getStatusInfo } from "./constants/orderStatuses"

export default function OrderStatusBadge({
  status,
  onChange,
  disabled = false,
}) {
  const statusInfo = getStatusInfo(status)

  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className={`px-3 py-1.5 rounded-full text-xs font-semibold border-0 cursor-pointer ${statusInfo.color} focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {ORDER_STATUSES.map((s) => (
        <option key={s.id} value={s.id}>
          {s.icon} {s.label}
        </option>
      ))}
    </select>
  )
}
