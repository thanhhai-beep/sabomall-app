import { useQuery } from "@tanstack/react-query"
import { ShopDiscountService } from "@/api/Client/ShopDiscount"

export const useShopDiscount = () => {
  return useQuery({
    queryKey: ["useShopDiscount"],
    queryFn: () => ShopDiscountService.getShops(),
    refetchOnWindowFocus: false,
  })
}
