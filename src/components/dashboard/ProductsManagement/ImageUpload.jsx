import { Upload, X, Image as ImageIcon } from "lucide-react"

export default function ImageUpload({
  imagePreview,
  onClear,
  onSelect,
  inputRef,
  disabled,
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Image Preview */}
      {imagePreview ? (
        <div className="relative w-32 h-32 rounded-xl overflow-hidden border-2 border-orange-200 bg-gray-50">
          <img
            src={imagePreview}
            alt="Preview"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClear}
            className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="w-32 h-32 rounded-xl border-2 border-dashed border-gray-300 hover:border-orange-400 bg-gray-50 hover:bg-orange-50 flex flex-col items-center justify-center cursor-pointer transition-all"
        >
          <ImageIcon size={28} className="text-gray-400 mb-2" />
          <span className="text-xs text-gray-500">Add Image</span>
        </div>
      )}

      {/* Upload Button */}
      <div className="flex-1 flex flex-col justify-center">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={onSelect}
          className="hidden"
          disabled={disabled}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors disabled:opacity-50 w-fit"
        >
          <Upload size={18} />
          {imagePreview ? "Change Image" : "Upload Image"}
        </button>
        <p className="text-xs text-gray-500 mt-2">
          JPEG, PNG, WebP or GIF. Max 5MB.
        </p>
      </div>
    </div>
  )
}
