import { isEmpty } from "lodash"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { TicketApi } from "@/api/Client/TicketApi"
import { TicketQueryAll } from "@/type/Ticket"

const fetcher = async (pageParam = 0, params?: TicketQueryAll) => {
  const rs = await TicketApi.getAllTicketsM1({
    ...params,
    page: pageParam,
    size: params?.size || 4,
    sort: "createdAt:desc",
  })

  return {
    data: rs?.data,
    pageCount: Number(rs?.headers["x-page-count"]),
    pageNumber: Number(rs?.headers["x-page-number"]),
    pageSize: Number(rs?.headers["x-page-size"]),
    totalCount: Number(rs?.headers["x-total-count"]),
  }
}

export const useGetListTicketInfinity = (params?: TicketQueryAll) => {
  const fn = useInfiniteQuery({
    queryKey: ["list_ticket_infinity", params],
    initialPageParam: 0,
    initialData: undefined,
    queryFn: ({ pageParam = 0 }) => fetcher(pageParam, params),
    refetchOnWindowFocus: false,

    getNextPageParam: (lastPage: any) => {
      if (isEmpty(lastPage?.data)) {
        return undefined
      }
      return lastPage.pageNumber < lastPage.pageCount ? lastPage.pageNumber + 1 : undefined
    },
  })

  return {
    ...fn,
  }
}

export const useGetStatusTicket = () =>
  useQuery({
    queryKey: ["ticket.status"],
    queryFn: () => TicketApi.getStatusTicket(),
  })

export const useGetSolutionTicket = () =>
  useQuery({
    queryKey: ["ticket.solution"],
    queryFn: () => TicketApi.getSolutionTicket(),
  })
