import { useState, useRef } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { supabase } from "../lib/supabase"

// ========================================
// API Functions
// ========================================

const fetchProducts = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) throw error
  return data || []
}

const addProductAPI = async (productData) => {
  const { data, error } = await supabase
    .from("products")
    .insert(productData)
    .select()
    .single()

  if (error) throw error
  return data
}

const updateProductAPI = async ({ id, ...productData }) => {
  const { data, error } = await supabase
    .from("products")
    .update(productData)
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

const deleteProductAPI = async (id) => {
  const { error } = await supabase.from("products").delete().eq("id", id)
  if (error) throw error
}

// ========================================
// Image Functions
// ========================================

const uploadImage = async (file) => {
  if (!file) return null

  const fileExt = file.name.split(".").pop()
  const fileName = `${Date.now()}-${Math.random()
    .toString(36)
    .substring(2)}.${fileExt}`
  const filePath = `product-images/${fileName}`

  const { error: uploadError } = await supabase.storage
    .from("products")
    .upload(filePath, file, { cacheControl: "3600", upsert: false })

  if (uploadError) throw uploadError

  const { data: urlData } = supabase.storage
    .from("products")
    .getPublicUrl(filePath)
  return urlData.publicUrl
}

const deleteImageFromStorage = async (imageUrl) => {
  if (!imageUrl) return

  const urlParts = imageUrl.split("/products/")
  if (urlParts.length < 2) return

  const filePath = urlParts[1]
  await supabase.storage.from("products").remove([filePath])
}

// ========================================
// Custom Hook
// ========================================

export const useProductsManagement = () => {
  const queryClient = useQueryClient()

  // Form state
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
  })

  // Image state
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [isUploading, setIsUploading] = useState(false)

  // Edit state
  const [editingProduct, setEditingProduct] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [editImageFile, setEditImageFile] = useState(null)
  const [editImagePreview, setEditImagePreview] = useState(null)

  // Refs
  const fileInputRef = useRef(null)
  const editFileInputRef = useRef(null)

  // Messages
  const [error, setError] = useState(null)
  const [successMessage, setSuccessMessage] = useState(null)

  // ========================================
  // Query
  // ========================================

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin-products"],
    queryFn: fetchProducts,
  })

  // ========================================
  // Mutations
  // ========================================

  const addMutation = useMutation({
    mutationFn: async (productData) => {
      let imageUrl = null
      if (imageFile) {
        setIsUploading(true)
        imageUrl = await uploadImage(imageFile)
        setIsUploading(false)
      }
      return addProductAPI({ ...productData, image_url: imageUrl })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] })
      resetForm()
      showSuccess("Product added successfully!")
    },
    onError: (err) => setError(`Failed to add product: ${err.message}`),
  })

  const updateMutation = useMutation({
    mutationFn: async ({ id, oldImageUrl, ...productData }) => {
      let imageUrl = oldImageUrl

      if (editImageFile) {
        setIsUploading(true)
        imageUrl = await uploadImage(editImageFile)
        if (oldImageUrl) await deleteImageFromStorage(oldImageUrl)
        setIsUploading(false)
      }

      return updateProductAPI({ id, ...productData, image_url: imageUrl })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] })
      cancelEditing()
      showSuccess("Product updated successfully!")
    },
    onError: (err) => setError(`Failed to update product: ${err.message}`),
  })

  const deleteMutation = useMutation({
    mutationFn: async ({ id, imageUrl }) => {
      if (imageUrl) await deleteImageFromStorage(imageUrl)
      return deleteProductAPI(id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] })
      showSuccess("Product deleted successfully!")
    },
    onError: (err) => setError(`Failed to delete product: ${err.message}`),
  })

  // ========================================
  // Helpers
  // ========================================

  const showSuccess = (message) => {
    setSuccessMessage(message)
    setTimeout(() => setSuccessMessage(null), 3000)
  }

  const resetForm = () => {
    setNewProduct({
      name: "",
      description: "",
      price: "",
      stock: "",
      category: "",
    })
    clearImage()
  }

  const clearImage = (isEdit = false) => {
    if (isEdit) {
      setEditImageFile(null)
      setEditImagePreview(null)
      if (editFileInputRef.current) editFileInputRef.current.value = ""
    } else {
      setImageFile(null)
      setImagePreview(null)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  const handleImageSelect = (e, isEdit = false) => {
    const file = e.target.files?.[0]
    if (!file) return

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"]
    if (!allowedTypes.includes(file.type)) {
      setError("Please select a valid image file")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB")
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      if (isEdit) {
        setEditImagePreview(reader.result)
        setEditImageFile(file)
      } else {
        setImagePreview(reader.result)
        setImageFile(file)
      }
    }
    reader.readAsDataURL(file)
    setError(null)
  }

  // ========================================
  // Actions
  // ========================================

  const handleAddProduct = async (e) => {
    e.preventDefault()
    setError(null)

    if (!newProduct.name.trim()) {
      setError("Product name is required")
      return
    }
    if (!newProduct.price || isNaN(newProduct.price)) {
      setError("Please enter a valid price")
      return
    }
    if (!newProduct.category) {
      setError("Please select a category")
      return
    }

    addMutation.mutate({
      name: newProduct.name.trim(),
      description: newProduct.description.trim() || null,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock, 10) || 0,
      category: newProduct.category,
    })
  }

  const startEditing = (product) => {
    setEditingProduct(product.id)
    setEditForm({
      name: product.name,
      description: product.description || "",
      price: product.price,
      stock: product.stock || 0,
      category: product.category,
    })
    setEditImagePreview(product.image_url)
    setEditImageFile(null)
  }

  const cancelEditing = () => {
    setEditingProduct(null)
    setEditForm({})
    setEditImageFile(null)
    setEditImagePreview(null)
  }

  const handleUpdateProduct = (productId, oldImageUrl) => {
    if (!editForm.name?.trim()) {
      setError("Product name is required")
      return
    }

    updateMutation.mutate({
      id: productId,
      oldImageUrl,
      name: editForm.name.trim(),
      description: editForm.description?.trim() || null,
      price: parseFloat(editForm.price),
      stock: parseInt(editForm.stock, 10) || 0,
      category: editForm.category,
    })
  }

  const handleDeleteProduct = (productId, productName, imageUrl) => {
    if (!window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      return
    }
    deleteMutation.mutate({ id: productId, imageUrl })
  }

  const refetch = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-products"] })
  }

  return {
    // Data
    products,
    loading: isLoading,

    // Form
    newProduct,
    setNewProduct,

    // Image
    imageFile,
    imagePreview,
    isUploading,
    fileInputRef,
    handleImageSelect,
    clearImage,

    // Edit
    editingProduct,
    editForm,
    setEditForm,
    editImageFile,
    editImagePreview,
    editFileInputRef,
    startEditing,
    cancelEditing,

    // Messages
    error,
    setError,
    successMessage,

    // Actions
    handleAddProduct,
    handleUpdateProduct,
    handleDeleteProduct,
    refetch,

    // Loading states
    isAdding: addMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  }
}
