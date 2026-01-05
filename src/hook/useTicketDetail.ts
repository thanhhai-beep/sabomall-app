import { useMessageNotification } from "./useMessageNotification"
import { AxiosError } from "axios"
import { QueryKey, useMutation, useQuery } from "@tanstack/react-query"
import { TicketDetailApi } from "@/api/Client/TicketDetailApi"
import { TicketCommentCriteria, TicketDetailView } from "@/type/Ticket"

export function useGetTicketDetail(code: string) {
  return useQuery<TicketDetailView | undefined, AxiosError<any>, TicketDetailView | undefined, QueryKey>({
    queryKey: ["getTicketDetail", code],
    queryFn: async ({ queryKey }) => {
      const response = await TicketDetailApi.getTicketDetail(queryKey[1] as string)
      return response.data
    },
    refetchOnWindowFocus: false,
    enabled: !!code,
    refetchInterval: false,
    retry: 1,
  })
}

export const useTicketStatuses = () => {
  return useQuery({
    queryKey: ["getTicketStatuses"],
    queryFn: async () => {
      try {
        const response = await TicketDetailApi.getTicketStatuses()
        return response.data
      } catch (_error) {
        //
      }
    },
    refetchOnWindowFocus: false,
    retry: 1,
  })
}

export const useTicketHistories = (code: string) => {
  return useQuery({
    queryKey: ["getTicketHistories"],
    queryFn: async () => {
      const response = await TicketDetailApi.getTicketHistories(code as string)
      return response.data
    },
    refetchOnWindowFocus: false,
    enabled: !!code,
    retry: 1,
  })
}

export const useTicketArchive = () => {
  return useMutation({
    mutationKey: ["archiveTicket"],
    mutationFn: async (code: string) => {
      return await TicketDetailApi.handleArchiveTicket(code as string)
    },
  })
}

export const useGetTicketComments = (code: string, filter: TicketCommentCriteria, enabled?: boolean) => {
  const { setMessage } = useMessageNotification()
  return useQuery({
    queryKey: ["getTicketComments", filter],
    queryFn: async ({ queryKey }) => {
      try {
        const response = await TicketDetailApi.getTicketComment(code as string, queryKey[1] as TicketCommentCriteria)
        return response
      } catch (error: any) {
        if (error.response.data.status === 500) {
          setMessage("Đã có lỗi xảy ra. Vui lòng thử lại sau")
        }
      }
    },
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: enabled ?? true,
  })
}

export const useCreateTicketComment = (code: string) => {
  return useMutation({
    mutationKey: ["createTicketComment"],
    mutationFn: async (payload: FormData) => {
      return await TicketDetailApi.createTicketComment(code as string, payload)
    },
  })
}
