import { Users, Loader2, AlertCircle, RefreshCw } from "lucide-react"
import { useUsersManagement } from "../../../hooks/useUsersManagement"
import UserCard from "./UserCard"

export default function UsersManagement() {
  const { users, loading, error, refetch, toggleRole } = useUsersManagement()

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 min-h-screen">
        <div className="text-center">
          <Loader2
            className="animate-spin mx-auto mb-4 text-orange-500"
            size={48}
          />
          <p className="text-gray-600 font-medium">Loading Users...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Users className="text-orange-500" />
            Users Management
          </h1>
          <p className="text-gray-500 text-sm">
            إدارة المستخدمين ({users.length})
          </p>
        </div>
        <button
          onClick={refetch}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <UserCard key={user.id} user={user} onToggleRole={toggleRole} />
        ))}
      </div>
    </div>
  )
}
