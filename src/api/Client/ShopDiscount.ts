import { apiDotaClient } from "@/util/Api/Client"

const getShops = () => apiDotaClient.get(`/admin/shop-discount`)

export const ShopDiscountService = {
  getShops,
}
