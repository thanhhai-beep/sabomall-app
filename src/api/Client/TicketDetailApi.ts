import { apiM1Client } from "@util/Api/Client"
import { CommentView } from "@/type/Comment"
import { TicketCommentCreateCommand, TicketCommentCriteria, TicketDetailView, TicketStateView, TicketStatusView } from "@/type/Ticket"

const getTicketDetail = (code: string) => {
  return apiM1Client.get<TicketDetailView>(`/customer/canines/claims/${code}`)
}

const getTicketStatuses = () => {
  return apiM1Client.get<TicketStatusView[]>(`/category/canines/ticket_statuses`, {
    params: {
      sort: "sort:asc",
    },
  })
}

const getTicketHistories = (code: string) => {
  return apiM1Client.get<TicketStateView[]>(`/customer/canines/claims/${code}/histories`)
}

const handleArchiveTicket = (code: string) => {
  return apiM1Client.patch<TicketDetailView>(`/customer/canines/claims/${code}/archive`)
}

const getTicketComment = (code: string, filter: TicketCommentCriteria) => {
  return apiM1Client.get<CommentView[]>(`/customer/ticket/${code}/comment`, {
    params: {
      sort: "timestamp:DESC",
      ...filter,
    },
  })
}

const createTicketComment = (code: string, payload: TicketCommentCreateCommand) => {
  return apiM1Client.post<CommentView>(`/customer/canines/claims/${code}/comments`, payload)
}

export const TicketDetailApi = {
  getTicketDetail,
  getTicketStatuses,
  getTicketHistories,
  handleArchiveTicket,
  getTicketComment,
  createTicketComment,
}
