export const CATEGORIES = [
  { id: "hot-drinks", name: "مشروبات ساخنة", nameEn: "Hot Drinks", icon: "☕" },
  {
    id: "cold-drinks",
    name: "مشروبات باردة",
    nameEn: "Cold Drinks",
    icon: "🧊",
  },
  { id: "desserts", name: "مخبوزات", nameEn: "Pastries", icon: "🍰" },
]

export const getCategoryInfo = (categoryId) => {
  return (
    CATEGORIES.find((c) => c.id === categoryId) || {
      name: categoryId,
      icon: "📦",
    }
  )
}
