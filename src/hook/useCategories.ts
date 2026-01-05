import { useQuery } from "@tanstack/react-query"
import { CategoryApi } from "@/api/Client/Categories"
import { TCategoryPartner, TCategoryPartnerParams } from "@/type/EIInformation"

export const useGetCategories = () => {
  return useQuery({
    queryKey: ["category-list"],
    queryFn: () => CategoryApi.getCategories(),
    refetchOnWindowFocus: false,
  })
}

export const useGetPublicOrderStatus = () => {
  return useQuery({
    queryKey: ["category.order-status"],
    queryFn: () => CategoryApi.getPublicOrderStatus(),
    refetchOnWindowFocus: false,
  })
}

export const useGetOrderServices = () => {
  return useQuery({
    queryKey: ["category.order-services"],
    queryFn: () => CategoryApi.getOrderServices(),
    refetchOnWindowFocus: false,
  })
}

export const useGetPublicPackageStatus = () => {
  return useQuery({
    queryKey: ["category.package-status"],
    queryFn: () => CategoryApi.getPublicPackageStatus(),
    refetchOnWindowFocus: false,
  })
}

export const useGetIEProviders = () => {
  return useQuery({
    queryKey: ["getImportExportProvider"],
    queryFn: async () => {
      try {
        const res = await CategoryApi.getIEProviders()
        return res.data
      } catch (error) {
        //
      }
    },
    refetchOnWindowFocus: false,
  })
}

export const useGetCategoriesPartner = (params?: TCategoryPartnerParams, enabled: boolean = false) => {
  return useQuery({
    queryKey: ["category-list-partner", params?.parentId],
    queryFn: async (): Promise<TCategoryPartner[]> => {
      const response = await CategoryApi.getCategoriesPartner(params)
      return response.data
    },
    refetchOnWindowFocus: false,
    enabled,
  })
}

export const useGetCategoriesStore = () => {
  return useQuery({
    queryKey: ["category-list-store"],
    queryFn: async (): Promise<TCategoryPartner[]> => {
      const response = await CategoryApi.getCategoriesStore()
      return response.data
    },
    refetchOnWindowFocus: false,
  })
}