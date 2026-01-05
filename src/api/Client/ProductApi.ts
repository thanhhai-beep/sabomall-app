import { IDataAnalytic, IProductAnalytic } from "@app/products/[slug]/section/ProductAnalytics/type"
import { appConfig } from "@config/app"
import { apiClient, apiClientWithAuth, apiGsaBi, apiSabomini, apiSabominiWithAuth } from "@util/Api/Client"
import { TProductGsaParams } from "@/type/Home"
import { IProduct, IProductRecommendResponse } from "@/type/Product"
import { IDataAddToCart, IProductDetail } from "@/type/ProductDetail"
import { ProductSearchRequestParam, TSearchCategory, TSupplier } from "@/type/Search"
import { getCookie } from "@/util/Cookie"

const searchProduct=( params?: ProductSearchRequestParam ) => apiSabomini.get<IProduct[]>(`/sbm/search`, { params })

const getProductDetail=( params?: { oid: string } ) => apiClient.get<IProductDetail>(`search/${params?.oid}`)

const getSupplier = (params?: { supplierId: string }) => apiClient.get<TSupplier>(`supplier`, { params })

const searchProductByImage=( params?: ProductSearchRequestParam ) => apiSabomini.get<IProduct[]>(`/sbm/search/image`, { params })

const getSearchImageRegions = (params?: any) => apiClient.get(`image/regions`, { params })

const addToCart = (data: IDataAddToCart) =>
  apiClientWithAuth.post<any>("add_skus", {
    ...data,
    affiliate: {
      atAffId: getCookie("_aff_sid") || "",
      utmSource: getCookie("_aff_network") || "",
      utmCampaign: getCookie("_aff_utm_campaign") || "",
    },
  })

const getProductAnalytics = (productData: IDataAnalytic) => {
  return apiGsaBi.post<IProductAnalytic>(`/item/search`, { ...productData })
}

const getCategories = async (categoryName: string) => {
  return await apiClient.get<TSearchCategory[]>(`categories/search?categoryName=${categoryName}`)
}

const getProductWeight = (data: { categoryId: string; price: string }) => {
  return apiGsaBi.get(`item/get_weight`, {
    params: data,
  })
}

const getShippingFee = (payload: any) => {
  return apiClientWithAuth.post(`orders/shipping-fee`, payload)
}

const getProductRecommends = (data: { code: string; params?: any }) => apiClient.get<IProductRecommendResponse>(`product-recommends/${data?.code}`, { params: data?.params })

const getPreviewFee = (body: any) => {
  return apiClientWithAuth.post(`extension/preview/fee`, body, {
    headers: {
      "X-Tenant": appConfig.tenant || "m26",
    },
  })
}

const getProductGsa = (params?: TProductGsaParams) => apiSabominiWithAuth.get<any[]>("/sbm/search/hot-product", { params })

const productSuggest=( params?: ProductSearchRequestParam ) => apiSabominiWithAuth.get<IProduct[]>(`/sbm/search/suggest-products`, { params })

export const ProductApi = {
  getProductDetail,
  getSupplier,
  searchProduct,
  searchProductByImage,
  addToCart,
  getProductAnalytics,
  getSearchImageRegions,
  getProductWeight,
  getShippingFee,
  getProductRecommends,
  getPreviewFee,
  getProductGsa,
  getCategories,
  productSuggest
}
