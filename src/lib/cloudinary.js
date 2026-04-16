const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`

// رفع صورة
export const uploadImage = async (file) => {
  if (!file) return null

  const formData = new FormData()
  formData.append("file", file)
  formData.append("upload_preset", UPLOAD_PRESET)
  formData.append("folder", "coffee-shop/products")

  try {
    const response = await fetch(UPLOAD_URL, {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      throw new Error("Failed to upload image")
    }

    const data = await response.json()
    return data.secure_url
  } catch (err) {
    console.error("Cloudinary upload error:", err)
    throw err
  }
}

// حذف صورة (اختياري - يحتاج backend)
// Cloudinary لا يسمح بالحذف من الـ frontend مباشرة
// لكن الصور القديمة لا تأخذ مساحة كبيرة
export const deleteImage = async (imageUrl) => {
  // يمكن تجاهل الحذف في الخطة المجانية
  // أو استخدام Firebase Cloud Function
  console.log("Image deletion skipped (Cloudinary free plan)")
}
