import { IParamStrapiDefault, ProductSuggestRequestParam } from "@type/Home"
import { IProduct, IProductRecommendResponse } from "@type/Product"
import { apiClient, apiStrapi } from "@util/Api/Server"
import { IProductDetail, ProductDetailRequestParam } from "@/type/ProductDetail"
import { IPagesData, StrapiResponse } from "@/type/strapi"

const getProductDetail = (id: ProductDetailRequestParam) => apiClient.get<IProductDetail>(`/search/${id}`)

const searchProduct = (params?: ProductSuggestRequestParam) => apiClient.get<IProduct[]>(`search`, params)

const getProductRecommends = (data: { code: string; params?: any }) => apiClient.get<IProductRecommendResponse>(`product-recommends/${data?.code}`, data?.params)

const getPages = (params?: IParamStrapiDefault) => apiStrapi.get<StrapiResponse<IPagesData>>("/pages", params)

export const ProductApi = {
  getProductDetail,
  searchProduct,
  getProductRecommends,
  getPages,
}
