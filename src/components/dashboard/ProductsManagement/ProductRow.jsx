import { Coffee, Edit, Trash2, Check, X, Upload } from "lucide-react"
import { CATEGORIES, getCategoryInfo } from "./constants/categories"

export default function ProductRow({
  product,
  isEditing,
  editForm,
  setEditForm,
  editImagePreview,
  setEditImagePreview,
  setEditImageFile,
  editFileInputRef,
  onImageSelect,
  onSave,
  onCancel,
  onEdit,
  onDelete,
}) {
  const categoryInfo = getCategoryInfo(product.category)

  if (isEditing) {
    return (
      <tr className="bg-orange-50">
        {/* Product Info (Editing) */}
        <td className="px-4 py-4">
          <div className="flex items-center gap-3">
            {/* Image */}
            <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 border border-gray-200 shrink-0 relative">
              {editImagePreview ? (
                <>
                  <img
                    src={editImagePreview}
                    alt={editForm.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setEditImagePreview(null)
                      setEditImageFile(null)
                    }}
                    className="absolute -top-1 -right-1 p-0.5 bg-red-500 text-white rounded-full"
                  >
                    <X size={10} />
                  </button>
                </>
              ) : (
                <div
                  onClick={() => editFileInputRef.current?.click()}
                  className="w-full h-full flex items-center justify-center cursor-pointer hover:bg-gray-200"
                >
                  <Upload size={16} className="text-gray-400" />
                </div>
              )}
              <input
                ref={editFileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => onImageSelect(e, true)}
                className="hidden"
              />
            </div>

            {/* Name & Description */}
            <div className="min-w-0 space-y-1">
              <input
                type="text"
                value={editForm.name}
                onChange={(e) =>
                  setEditForm({ ...editForm, name: e.target.value })
                }
                className="w-full p-1 border rounded text-sm font-medium"
              />
              <input
                type="text"
                value={editForm.description || ""}
                onChange={(e) =>
                  setEditForm({ ...editForm, description: e.target.value })
                }
                placeholder="Description"
                className="w-full p-1 border rounded text-xs"
              />
            </div>
          </div>
        </td>

        {/* Category */}
        <td className="px-4 py-4">
          <select
            value={editForm.category}
            onChange={(e) =>
              setEditForm({ ...editForm, category: e.target.value })
            }
            className="p-1 border rounded text-sm"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.nameEn}
              </option>
            ))}
          </select>
        </td>

        {/* Price */}
        <td className="px-4 py-4">
          <input
            type="number"
            step="0.01"
            value={editForm.price}
            onChange={(e) =>
              setEditForm({ ...editForm, price: e.target.value })
            }
            className="w-20 p-1 border rounded text-sm"
          />
        </td>

        {/* Stock */}
        <td className="px-4 py-4">
          <input
            type="number"
            min="0"
            value={editForm.stock}
            onChange={(e) =>
              setEditForm({ ...editForm, stock: e.target.value })
            }
            className="w-16 p-1 border rounded text-sm"
          />
        </td>

        {/* Actions */}
        <td className="px-4 py-4 text-right">
          <div className="flex items-center justify-end gap-1">
            <button
              onClick={onSave}
              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              title="Save"
            >
              <Check size={18} />
            </button>
            <button
              onClick={onCancel}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title="Cancel"
            >
              <X size={18} />
            </button>
          </div>
        </td>
      </tr>
    )
  }

  return (
    <tr className="hover:bg-orange-50 transition-colors">
      {/* Product Info */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 border border-gray-200 shrink-0">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Coffee size={20} className="text-gray-400" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">
              {product.name}
            </p>
            {product.description && (
              <p className="text-xs text-gray-500 truncate max-w-[200px]">
                {product.description}
              </p>
            )}
          </div>
        </div>
      </td>

      {/* Category */}
      <td className="px-4 py-4">
        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
          <span>{categoryInfo.icon}</span>
          <span>{categoryInfo.name}</span>
        </span>
      </td>

      {/* Price */}
      <td className="px-4 py-4">
        <span className="text-sm font-semibold text-green-600">
          ${product.price?.toFixed(2)}
        </span>
      </td>

      {/* Stock */}
      <td className="px-4 py-4">
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${
            product.stock > 10
              ? "bg-green-100 text-green-800"
              : product.stock > 0
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {product.stock || 0}
        </span>
      </td>

      {/* Actions */}
      <td className="px-4 py-4 text-right">
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={onEdit}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </td>
    </tr>
  )
}
