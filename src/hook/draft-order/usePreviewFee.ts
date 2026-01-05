import { useCallback } from "react"
import { useQuery } from "@tanstack/react-query"
import { ProductApi } from "@/api/Client/ProductApi"

type TArgs = {
  itemId?: string
  specId?: string
  quantity?: number
  sellerOpenId?: string
  unitPrice?: number
}[]

type TDatas = {
  amount: number
  localShippingCost: number
  memberPriceDiscount: number
}

type TCallback = {
  onError: (error: any) => void
}

export const usePreviewFeeQuery = (arg: TArgs, enable?: boolean, callback?: TCallback) => {
  const fetcher = useCallback(async () => {
    const rs = await ProductApi.getPreviewFee(arg)
    return rs.data as TDatas
  }, [arg])
  const fn = useQuery({
    queryKey: ["usePreviewFeeQuery", arg],
    queryFn: fetcher,
    refetchOnWindowFocus: false,
    retry: false,
    enabled: enable,
    throwOnError: (error: Error) => {
      callback?.onError(error)
      return false
    },
  })

  return {
    ...fn,
    data: fn.data as TDatas,
    error: fn.error as any,
  }
}
