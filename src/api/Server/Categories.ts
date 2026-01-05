import { apiClient } from "@util/Api/Server"
import { ICategoryView } from "@/type/Categories"

const getCategories = () => apiClient.get<ICategoryView[]>("/categories")

export const CategoryApi = {
  getCategories,
}
