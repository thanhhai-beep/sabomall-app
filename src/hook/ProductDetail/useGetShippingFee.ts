import { useCallback } from "react"
import { ProductApi } from "@api/Client/ProductApi"
import { useQuery } from "@tanstack/react-query"

type TArgs = {
  payload: any
  enabled: boolean
}

type TDataFee = {
  internationalShippingFee: number
  goodsProtectionFee: number
  vietnamDomesticShippingFee: null | number
  shippingFee: number
}

export const useGetShippingFeeQuery = ({ payload, enabled }: TArgs) => {
  const fetcher = useCallback(async () => {
    const rs = await ProductApi.getShippingFee(payload)
    return rs.data as TDataFee
  }, [payload])

  const fn = useQuery({
    queryKey: ["useGetShippingFeeQuery", payload],
    queryFn: fetcher,
    enabled,
    refetchOnWindowFocus: false,
    retry: false,
  })
  return {
    ...fn,
  }
}
