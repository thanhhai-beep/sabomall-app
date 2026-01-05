import { apiClientWithAuth } from "@util/Api/Client"
import { getCookie } from "@/util/Cookie"

const getCart = async () => {
  try {
    return await apiClientWithAuth.get(`/cart/items?isOnly1688Marketplace=false`)
  } catch (error) {
    return null
  }
}
const onUpdateQuantity = (skuId: string | number, quantity: number, marketplace: string) =>
  apiClientWithAuth.patch(`/cart/skus`, {
    skuId,
    quantity,
    marketplace,
    affiliate: {
      atAffId: getCookie("_aff_sid") || "",
      utmSource: getCookie("_aff_network") || "",
      utmCampaign: getCookie("_aff_utm_campaign") || "",
    },
  })
const onDeleteSkus = (skuIds: any) => apiClientWithAuth.delete(`/cart/skus`, { data: skuIds })
export const CartApi = {
  getCart,
  onUpdateQuantity,
  onDeleteSkus,
}
