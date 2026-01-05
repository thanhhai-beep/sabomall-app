import { apiClient, apiM1Client, apiSabomini, apiSabominiWithAuth } from "@util/Api/Client"
import { ICategoryView } from "@/type/Categories"
import { EIProviderView, TCategoryPartner, TCategoryPartnerParams } from "@/type/EIInformation"

const getCategories = () => apiClient.get<ICategoryView[]>("/categories")

const getPublicOrderStatus = () =>
  apiM1Client.get(`/categories/public_order_statuses`, {
    params: {
      size: 1000,
      page: 0,
      sort: "position:asc",
    },
  })

const getOrderServices = () =>
  apiM1Client.get("categories/order_services", {
    params: {
      size: 1000,
      page: 0,
    },
  })

const getPublicPackageStatus = () => {
  return apiM1Client.get(`/categories/public_package_statuses`, {
    params: {
      size: 1000,
      page: 0,
      sort: "position:asc",
    },
  })
}

const getIEProviders = () => {
  return apiClient.get<EIProviderView[]>(`/categories/supplier_quote`)
}

const getCategoriesPartner = (params?: TCategoryPartnerParams) => {
  return apiSabomini.get<TCategoryPartner[]>(`/sbm/categories/partner`, { params })
}

const getCategoriesStore = () => {
  return apiSabominiWithAuth.get<any>(`/sbm/categories/interested/store`)
}

export const CategoryApi = {
  getCategories,
  getPublicOrderStatus,
  getOrderServices,
  getPublicPackageStatus,
  getIEProviders,
  getCategoriesPartner,
  getCategoriesStore
}
