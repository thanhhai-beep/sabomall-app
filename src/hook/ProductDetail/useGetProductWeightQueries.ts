import { map } from "lodash"
import { useCallback } from "react"
import { ProductApi } from "@api/Client/ProductApi"
import { useQueries } from "@tanstack/react-query"

type TArgs = {
  params?: any
  enabled: boolean
}

export const useGetProductWeightQueries = (arg: TArgs) => {
  const fetcher = useCallback(async (data: any) => {
    const rs = await ProductApi.getProductWeight(data)
    return rs?.data
  }, [])

  const fn = useQueries({
    queries: map(arg?.params, (item) => {
      return {
        queryKey: ["useGetProductWeightQuery", item?.specId],
        queryFn: () => fetcher({ categoryId: item?.categoryId, price: item?.price }),
        enabled: arg?.enabled || false,
        refetchOnWindowFocus: false,
        retry: false,
      }
    }),
  })
  return {
    ...fn,
  }
}
