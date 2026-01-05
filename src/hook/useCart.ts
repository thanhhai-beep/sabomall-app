import { useQuery } from "@tanstack/react-query"
import { CartApi } from "@/api/Client/Cart"

export const useGetCart = () => {
  return useQuery({
    queryKey: ["cart-list"],
    queryFn: async () => {
      return await CartApi.getCart()
    },
    refetchOnWindowFocus: false,
  })
}
