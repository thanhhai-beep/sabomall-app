import { apiClient } from "@util/Api/Server"
import { IProductRecommend } from "@/type/ProductRecommend"

const getProductRecommends = () => apiClient.get<IProductRecommend[]>("/product-recommends")

export const ProductRecommendsApi = {
  getProductRecommends,
}
