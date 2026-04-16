import { ShoppingCart, ArrowUpRight } from "lucide-react"

const getStatusStyle = (status) => {
  switch (status) {
    case "delivered":
      return "bg-green-100 text-green-700"
    case "shipped":
      return "bg-blue-100 text-blue-700"
    default:
      return "bg-yellow-100 text-yellow-700"
  }
}

export default function RecentOrdersTable({ orders, onViewAll }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
          <p className="text-sm text-gray-500">آخر الطلبات</p>
        </div>
        <button
          onClick={onViewAll}
          className="text-orange-600 hover:text-orange-700 text-sm font-medium flex items-center gap-1"
        >
          View all
          <ArrowUpRight size={16} />
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="p-8 text-center text-gray-500">
          <ShoppingCart size={40} className="mx-auto mb-3 text-gray-300" />
          <p>No orders yet</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {/* <h2 className="text-md font-bold text-white"> */}#
                    {order.name ? order.name.slice(0, 3).toUpperCase() : "ORD"}-
                    {order.id.slice(0, 5).toUpperCase()}
                    {/* </h2> */}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {order.profiles?.email || "Unknown"}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">
                    ${order.total_price?.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusStyle(
                        order.status,
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
