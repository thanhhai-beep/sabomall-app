import { BannerItemResponse, BannerRequestParam } from "@type/Banner"
import { apiClient } from "@util/Api/Server"

const getBanners = async (params: BannerRequestParam) => {
  return await apiClient.get<BannerItemResponse[]>("/banners", params)
}

export const BannerApi = {
  getBanners,
}
