import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { supabase } from "../lib/supabase"

const fetchUsers = async () => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) throw error
  return data || []
}

const toggleRoleAPI = async ({ userId, newRole }) => {
  const { error } = await supabase
    .from("profiles")
    .update({ role: newRole })
    .eq("id", userId)

  if (error) throw error
}

export const useUsersManagement = () => {
  const queryClient = useQueryClient()

  const {
    data: users = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["admin-users"],
    queryFn: fetchUsers,
  })

  const toggleRoleMutation = useMutation({
    mutationFn: toggleRoleAPI,
    onMutate: async ({ userId, newRole }) => {
      await queryClient.cancelQueries({ queryKey: ["admin-users"] })

      const previousUsers = queryClient.getQueryData(["admin-users"])

      queryClient.setQueryData(["admin-users"], (old) =>
        old?.map((user) =>
          user.id === userId ? { ...user, role: newRole } : user
        )
      )

      return { previousUsers }
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(["admin-users"], context?.previousUsers)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] })
    },
  })

  const toggleRole = (userId, currentRole) => {
    const newRole = currentRole === "admin" ? "customer" : "admin"
    toggleRoleMutation.mutate({ userId, newRole })
  }

  return {
    users,
    loading: isLoading,
    error: error?.message,
    refetch,
    toggleRole,
    isToggling: toggleRoleMutation.isPending,
  }
}
