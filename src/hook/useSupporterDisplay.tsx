import { useCallback } from "react"
import { useQuery } from "@tanstack/react-query"
import { supporterApi } from "@/api/Client/SupporterApi"

export const useGetSupportQuery = () => {
  const fetcher = useCallback(async () => {
    try {
      const rs = await supporterApi.getSupporters()
      return rs.data
    } catch (error) {
      //
    }
  }, [])

  return useQuery({
    queryKey: ["useGetSupportQuery"],
    queryFn: fetcher,
    refetchOnWindowFocus: false,
    retry: false,
  })
}

export const useGetSupportListQuery = () => {
  const fetcher = useCallback(async () => {
    try {
      const rs = await supporterApi.getSupporterRoles()
      return rs.data
    } catch (error) {
      //
    }
  }, [])

  return useQuery({
    queryKey: ["useGetSupportListQuery"],
    queryFn: fetcher,
    refetchOnWindowFocus: false,
    retry: false,
  })
}
