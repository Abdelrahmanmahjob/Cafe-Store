import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  collection,
  getDocs,
  updateDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore"
import { db } from "../lib/firebase"

const fetchUsers = async () => {
  const q = query(collection(db, "profiles"), orderBy("createdAt", "desc"))
  const snapshot = await getDocs(q)
  return snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    created_at:
      d.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
  }))
}

const toggleRoleAPI = async ({ userId, newRole }) => {
  const userRef = doc(db, "profiles", userId)
  await updateDoc(userRef, { role: newRole })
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
          user.id === userId ? { ...user, role: newRole } : user,
        ),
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
