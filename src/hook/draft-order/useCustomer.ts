import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { CustomerApi } from "@/api/Client/CustomerApi"
import { ICustomer } from "@/type/Customer"

export const useCustomer = () => {
  const [customer, setCustomer] = useState<ICustomer[]>([])
  const { data, refetch, isFetching } = useQuery({
    queryKey: ["getCustomer"],
    queryFn: () => CustomerApi.getCustomer(),
    refetchOnWindowFocus: true,
  })
  useEffect(() => {
    if (data && data.data.length > 0) {
      setCustomer(data?.data?.sort((a, b) => b.currency?.localeCompare(a.currency)))
    }
  }, [data])
  return { customer, refetch, isLoading: isFetching }
}
