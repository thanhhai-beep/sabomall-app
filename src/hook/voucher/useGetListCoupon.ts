import { useCallback } from "react"
import { useQuery } from "@tanstack/react-query"
import { TCouponCode } from "@/type/Coupon"
import { apiM1Client } from "@/util/Api/Client"

export const useGetListCoupon = () => {
  const fetcher = useCallback(async () => {
    const rs = await apiM1Client.get("/customer/customer_coupon")
    return rs.data
  }, [])

  const fn = useQuery<TCouponCode[]>({
    queryKey: ["useGetListCoupon"],
    queryFn: fetcher,
    refetchOnWindowFocus: false,
    retry: false,
  })
  return {
    ...fn,
  }
}
