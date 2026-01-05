import { apiM1Client } from "@util/Api/Client"
import { ITicket, SolutionTicket, StatusTicket, TicketQueryAll, TReason, TSolution } from "@/type/Ticket"

const getTicketReasons = async (type: string) => {
  return await apiM1Client.get<TReason>(`/category/canines/reasons?ticketTypes=${type}`)
}

const getTicketSolutions = async () => {
  return await apiM1Client.get<TSolution>("/category/canines/solutions?ticketTypes=order")
}

const createTicket = async (body: FormData) => {
  return await apiM1Client.post("/customer/canines/claims", body)
}

const getAllTicketsM1 = (params: TicketQueryAll) => {
  return apiM1Client.get<ITicket[]>("/customer/canines/claims", { params })
}

const getStatusTicket = () => {
  return apiM1Client.get<StatusTicket[]>("/category/canines/ticket_statuses", {
    params: {
      sort: "sort:ASC",
    },
  })
}

const getSolutionTicket = () => {
  return apiM1Client.get<SolutionTicket[]>("/category/canines/solutions?ticketTypes=order")
}

export const TicketApi = {
  getTicketReasons,
  getTicketSolutions,
  createTicket,
  getAllTicketsM1,
  getStatusTicket,
  getSolutionTicket,
}
