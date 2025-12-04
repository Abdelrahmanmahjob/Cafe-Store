import { Coffee, Package } from "lucide-react"
import ProductRow from "./ProductRow"

export default function ProductsTable({
  products,
  editingProduct,
  editForm,
  setEditForm,
  editImagePreview,
  setEditImagePreview,
  setEditImageFile,
  editFileInputRef,
  onImageSelect,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}) {
  if (products.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Coffee className="text-orange-500" />
          Product List
        </h2>
        <div className="text-center py-12">
          <Package size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">No products found.</p>
          <p className="text-gray-400 text-sm">Add your first product above!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Coffee className="text-orange-500" />
        Product List
        <span className="ml-2 px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-normal">
          {products.length} items
        </span>
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Product
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Price
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Stock
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => (
              <ProductRow
                key={product.id}
                product={product}
                isEditing={editingProduct === product.id}
                editForm={editForm}
                setEditForm={setEditForm}
                editImagePreview={editImagePreview}
                setEditImagePreview={setEditImagePreview}
                setEditImageFile={setEditImageFile}
                editFileInputRef={editFileInputRef}
                onImageSelect={onImageSelect}
                onSave={() => onSaveEdit(product.id, product.image_url)}
                onCancel={onCancelEdit}
                onEdit={() => onStartEdit(product)}
                onDelete={() =>
                  onDelete(product.id, product.name, product.image_url)
                }
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
