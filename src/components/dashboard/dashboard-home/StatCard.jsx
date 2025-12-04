import { ArrowUpRight } from "lucide-react"

export default function StatCard({ stat }) {
  const Icon = stat.icon

  return (
    <div
      onClick={stat.onClick}
      className={`
        bg-white rounded-2xl p-6 shadow-sm border border-gray-100
        hover:shadow-lg transition-all duration-300 
        ${stat.onClick ? "cursor-pointer hover:scale-[1.02]" : ""}
      `}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-sm">{stat.title}</p>
          <p className="text-xs text-gray-400">{stat.titleAr}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
        </div>
        <div className={`${stat.lightColor} p-3 rounded-xl`}>
          <Icon size={24} className={stat.textColor} />
        </div>
      </div>
      {stat.onClick && (
        <div
          className={`mt-4 flex items-center gap-1 ${stat.textColor} text-sm font-medium`}
        >
          <span>View all</span>
          <ArrowUpRight size={16} />
        </div>
      )}
    </div>
  )
}
