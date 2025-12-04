export default function SidebarMenuItem({ item, isActive, onClick }) {
  const Icon = item.icon

  return (
    <li>
      <button
        onClick={onClick}
        className={`
          w-full flex items-center gap-3 px-4 py-3 rounded-xl
          transition-all duration-200 text-left cursor-pointer
          ${
            isActive
              ? "bg-orange-600 text-white shadow-lg shadow-orange-600/30"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }
        `}
      >
        <Icon size={20} className={isActive ? "text-white" : "text-gray-400"} />
        <div className="flex-1">
          <span className="font-medium">{item.label}</span>
          <span className="text-xs block opacity-70">{item.labelAr}</span>
        </div>
        {isActive && <div className="w-2 h-2 bg-white rounded-full" />}
      </button>
    </li>
  )
}
