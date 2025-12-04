import {
  Package,
  RefreshCw,
  AlertCircle,
  X,
  Check,
  Loader2,
} from "lucide-react"
import { useProductsManagement } from "../../../hooks/useProductsManagement"
import ProductForm from "./ProductForm"
import ProductsTable from "./ProductsTable"

export default function Products() {
  const {
    products,
    loading,
    newProduct,
    setNewProduct,
    imagePreview,
    fileInputRef,
    handleImageSelect,
    clearImage,
    editingProduct,
    editForm,
    setEditForm,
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
    isAdding,
    isUploading,
  } = useProductsManagement()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <div className="text-center">
          <Loader2
            className="animate-spin mx-auto mb-4 text-orange-500"
            size={40}
          />
          <p className="text-gray-600">Loading Products...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Package className="text-orange-500" />
            Products Management
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage your coffee shop products
          </p>
        </div>
        <button
          onClick={refetch}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-gray-700"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </header>

      {/* Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} />
          <span className="flex-1">{error}</span>
          <button
            onClick={() => setError(null)}
            className="text-red-500 hover:text-red-700 p-1"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {successMessage && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-center gap-2">
          <Check size={20} />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Add Product Form */}
      <ProductForm
        newProduct={newProduct}
        setNewProduct={setNewProduct}
        imagePreview={imagePreview}
        fileInputRef={fileInputRef}
        onImageSelect={(e) => handleImageSelect(e, false)}
        onClearImage={() => clearImage(false)}
        onSubmit={handleAddProduct}
        isAdding={isAdding}
        isUploading={isUploading}
      />

      {/* Products Table */}
      <ProductsTable
        products={products}
        editingProduct={editingProduct}
        editForm={editForm}
        setEditForm={setEditForm}
        editImagePreview={editImagePreview}
        setEditImagePreview={setEditImagePreview}
        setEditImageFile={setEditImageFile}
        editFileInputRef={editFileInputRef}
        onImageSelect={handleImageSelect}
        onStartEdit={startEditing}
        onCancelEdit={cancelEditing}
        onSaveEdit={handleUpdateProduct}
        onDelete={handleDeleteProduct}
      />
    </div>
  )
}
