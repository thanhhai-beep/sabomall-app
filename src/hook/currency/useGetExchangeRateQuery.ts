import { useCallback } from "react"
import { useQuery } from "@tanstack/react-query"
import { apiM1Client } from "@/util/Api/Client"

enum Status {
  Active = "ACTIVE",
  Inactive = "INACTIVE",
}

type Data = {
  base: string
  code: string
  exchange: string
  id: number
  rate: number
  status: Status
}

export const useGetExchangeRateQuery = () => {
  const fetcher = useCallback(async () => {
    const rs = await apiM1Client.get("/exchange_rates/current")
    return rs.data as Data[]
  }, [])

  const fn = useQuery({
    queryKey: ["useGetExchangeRateQuery"],
    queryFn: fetcher,
    refetchOnWindowFocus: false,
  })

  return {
    ...fn,
  }
}
