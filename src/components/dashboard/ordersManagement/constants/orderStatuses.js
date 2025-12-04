export const ORDER_STATUSES = [
  {
    id: "pending",
    label: "Pending",
    color: "bg-yellow-100 text-yellow-700",
    icon: "⏳",
  },
  {
    id: "shipped",
    label: "Shipped",
    color: "bg-blue-100 text-blue-700",
    icon: "🚚",
  },
  {
    id: "delivered",
    label: "Delivered",
    color: "bg-green-100 text-green-700",
    icon: "✅",
  },
  {
    id: "cancelled",
    label: "Cancelled",
    color: "bg-red-100 text-red-700",
    icon: "❌",
  },
]

export const getStatusInfo = (statusId) => {
  return ORDER_STATUSES.find((s) => s.id === statusId) || ORDER_STATUSES[0]
}
