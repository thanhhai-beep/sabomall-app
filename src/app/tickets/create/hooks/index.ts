import { useMutation, useQuery } from "@tanstack/react-query"
import { TicketApi } from "@/api/Client/TicketApi"
import { TReason, TSolution } from "@/type/Ticket"

export const useReasonsTicketQuery = (arg: { type: "ORDER_PRODUCT" | "order" }) => {
  return useQuery<TReason>({
    queryKey: ["useReasonsTicketQuery", arg.type],
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    queryFn: () => TicketApi.getTicketReasons(arg.type).then((r) => r.data),
  })
}

export const useSolutionsTicketQuery = () => {
  return useQuery<TSolution>({
    queryKey: ["useSolutionsTicketQuery"],
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    queryFn: () => TicketApi.getTicketSolutions().then((r) => r.data),
  })
}

export const useCreateTicketMutation = () => {
  return useMutation({
    mutationKey: ["useCreateTicketMutation"],
    mutationFn: (data: FormData) => TicketApi.createTicket(data),
  })
}
