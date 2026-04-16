import { useState, useRef } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore"
import { db } from "../lib/firebase"
import { uploadImage, deleteImage } from "../lib/cloudinary"

// ========================================
// API Functions
// ========================================

const fetchProducts = async () => {
  const q = query(collection(db, "products"), orderBy("createdAt", "desc"))
  const snapshot = await getDocs(q)
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
}

const addProductAPI = async (productData) => {
  const docRef = await addDoc(collection(db, "products"), {
    ...productData,
    createdAt: serverTimestamp(),
  })
  return { id: docRef.id, ...productData }
}

const updateProductAPI = async ({ id, ...productData }) => {
  const productRef = doc(db, "products", id)
  await updateDoc(productRef, productData)
  return { id, ...productData }
}

const deleteProductAPI = async (id) => {
  await deleteDoc(doc(db, "products", id))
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
        try {
          imageUrl = await uploadImage(imageFile)
        } finally {
          setIsUploading(false)
        }
      }

      return addProductAPI({ ...productData, image_url: imageUrl })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] })
      queryClient.invalidateQueries({ queryKey: ["products"] })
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
        try {
          imageUrl = await uploadImage(editImageFile)
          // حذف الصورة القديمة (اختياري)
          if (oldImageUrl) await deleteImage(oldImageUrl)
        } finally {
          setIsUploading(false)
        }
      }

      return updateProductAPI({ id, ...productData, image_url: imageUrl })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] })
      queryClient.invalidateQueries({ queryKey: ["products"] })
      cancelEditing()
      showSuccess("Product updated successfully!")
    },
    onError: (err) => setError(`Failed to update product: ${err.message}`),
  })

  const deleteMutation = useMutation({
    mutationFn: async ({ id, imageUrl }) => {
      if (imageUrl) await deleteImage(imageUrl)
      return deleteProductAPI(id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] })
      queryClient.invalidateQueries({ queryKey: ["products"] })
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
      setError("Please select a valid image file (JPEG, PNG, WebP, GIF)")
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
    if (!window.confirm(`Delete "${productName}"?`)) return
    deleteMutation.mutate({ id: productId, imageUrl })
  }

  const refetch = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-products"] })
  }

  return {
    products,
    loading: isLoading,
    newProduct,
    setNewProduct,
    imageFile,
    imagePreview,
    isUploading,
    fileInputRef,
    handleImageSelect,
    clearImage,
    editingProduct,
    editForm,
    setEditForm,
    editImageFile,
    editImagePreview,
    setEditImagePreview,
    setEditImageFile,
    editFileInputRef,
    startEditing,
    cancelEditing,
    error,
    setError,
    successMessage,
    handleAddProduct,
    handleUpdateProduct,
    handleDeleteProduct,
    refetch,
    isAdding: addMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  }
}
