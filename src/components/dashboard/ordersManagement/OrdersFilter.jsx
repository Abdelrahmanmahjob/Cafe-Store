import { ORDER_STATUSES } from "./constants/orderStatuses"

export default function OrdersFilter({
  filter,
  onFilterChange,
  getOrdersCount,
}) {
  return (
    <div className="flex gap-2 flex-wrap">
      <button
        onClick={() => onFilterChange("all")}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          filter === "all"
            ? "bg-orange-500 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        All ({getOrdersCount("all")})
      </button>

      {ORDER_STATUSES.map((status) => (
        <button
          key={status.id}
          onClick={() => onFilterChange(status.id)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
            filter === status.id
              ? "bg-orange-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          <span>{status.icon}</span>
          <span>
            {status.label} ({getOrdersCount(status.id)})
          </span>
        </button>
      ))}
    </div>
  )
}
