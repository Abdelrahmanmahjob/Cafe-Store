export default function AlertCard({ alert }) {
  const Icon = alert.icon

  return (
    <div
      className={`${alert.bgColor} ${alert.borderColor} border rounded-xl p-4 flex items-center gap-4`}
    >
      <div className="p-3 bg-white rounded-xl shadow-sm">
        <Icon size={24} className={alert.color} />
      </div>
      <div>
        <p className={`text-2xl font-bold ${alert.color}`}>{alert.value}</p>
        <p className="text-gray-600 text-sm">{alert.title}</p>
      </div>
    </div>
  )
}
