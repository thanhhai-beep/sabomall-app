import { useQuery } from "@tanstack/react-query"
import { alibabaTransportApi } from "@/api/Client/AlibabaTransportApi"

export const useGetAlibabaTransport = (code: string) => {
  return useQuery({
    queryKey: ["useGetAlibabaTransport", code],
    queryFn: async ({ queryKey }) => {
      const response = await alibabaTransportApi.getTransportTracking(queryKey[1])
      return response.data
    },
    refetchOnWindowFocus: false,
  })
}

export const useGetAlibabaMilestones = () => {
  return useQuery({
    queryKey: ["useGetAlibabaMilestones"],
    queryFn: async () => {
      const res = await alibabaTransportApi.getTransportMilestones()
      return res.data
    },
    refetchOnWindowFocus: false,
    retry: 1,
  })
}
