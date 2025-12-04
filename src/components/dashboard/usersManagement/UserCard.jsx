import { Shield, User, Mail, Calendar } from "lucide-react"

export default function UserCard({ user, onToggleRole }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center ${
              user.role === "admin" ? "bg-orange-100" : "bg-gray-100"
            }`}
          >
            {user.role === "admin" ? (
              <Shield className="text-orange-600" size={24} />
            ) : (
              <User className="text-gray-600" size={24} />
            )}
          </div>
          <div>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                user.role === "admin"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {user.role}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <Mail size={14} className="text-gray-400" />
          <span className="text-gray-700 truncate">{user.email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Calendar size={14} className="text-gray-400" />
          <span className="text-gray-500">
            {new Date(user.created_at).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t">
        <button
          onClick={() => onToggleRole(user.id, user.role)}
          className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
            user.role === "admin"
              ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
              : "bg-orange-100 text-orange-700 hover:bg-orange-200"
          }`}
        >
          {user.role === "admin" ? "Remove Admin" : "Make Admin"}
        </button>
      </div>
    </div>
  )
}
