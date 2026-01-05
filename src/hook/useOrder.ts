import { useMessageNotification } from "./useMessageNotification"
import { message } from "antd"
import { isEmpty } from "lodash"
import { useMemo } from "react"
import { OrderApi } from "@api/Client/OrderApi"
import { useGetPublicOrderStatus, useGetPublicPackageStatus } from "@hook/useCategories"
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { ClaimQuery, DraftOrderUpdateCommand, IDataOrderInfinity, IOrderQuery, OrderStatusView } from "@type/Order"
import { CommentCriteria } from "@/type/Comment"

export const useGetOrderStatistic = () =>
  useMutation({
    mutationKey: ["getOrderStatistic"],
    mutationFn: () => OrderApi.getStatistic(),
  })

export const useQueryGetOrderStatistic = (enableOn?: boolean) =>
  useQuery({
    queryKey: ["getOrderStatistic"],
    queryFn: () => OrderApi.getStatistic(),
    enabled: enableOn,
  })

export const useQueryGetListOrderM1 = (params: IOrderQuery) =>
  useQuery({
    queryKey: ["order.list_order_m1"],
    queryFn: () => OrderApi.getListM1(params),
  })

export const useQueryGetListOrderM26 = (params: IOrderQuery, enableOn: boolean) =>
  useQuery({
    queryKey: ["order.list_order_m26"],
    queryFn: () => OrderApi.getListM26(params),
    enabled: enableOn,
  })

export const useGetListOrderM1Infinity = (initialData: IDataOrderInfinity, params: IOrderQuery) => {
  return useInfiniteQuery({
    enabled: params.statuses ? (params.statuses.includes("NEW") || params.statuses.includes("CANCELED") ? false : true) : false,
    initialPageParam: 0,
    initialData: initialData,
    queryKey: ["list_order_m1_infinity", params],
    queryFn: async ({ pageParam }) => {
      const rs = await OrderApi.getListM1({
        ...params,
        page: pageParam,
      })

      return {
        data: rs?.data,
        pageCount: Number(rs?.headers["x-page-count"]),
        pageNumber: Number(rs?.headers["x-page-number"]),
        pageSize: Number(rs?.headers["x-page-size"]),
        totalCount: Number(rs?.headers["x-total-count"]),
      }
    },
    getNextPageParam: (lastPage: any) => {
      if (isEmpty(lastPage?.data)) {
        return undefined
      }
      return lastPage.pageNumber < lastPage.pageCount ? lastPage.pageNumber + 1 : undefined
    },
  })
}

export const useOrderStatusNameMapping = () => {
  const orderStatusQuery = useGetPublicOrderStatus()
  return useMemo(() => {
    const orderStatuses = orderStatusQuery.data
    let result: Record<string, string> = {}
    if (orderStatuses && orderStatuses?.data?.length > 0) {
      result = orderStatuses?.data?.reduce((acc: Record<string, string>, { code, name }: OrderStatusView) => {
        acc[code] = name
        return acc
      }, {})
    }
    return result
  }, [orderStatusQuery])
}

export const useGetCountOrderNewCanceled = (params: IOrderQuery) =>
  useQuery({
    queryKey: ["count_m26_order"],
    queryFn: () => OrderApi.getTotalM26(params),
  })

export const useGetCountOrderNewCanceledMutation = (params: IOrderQuery) =>
  useMutation({
    mutationKey: ["count_m26_order_mutation"],
    mutationFn: () => OrderApi.getTotalM26(params),
  })

export const useGetOrderReason = () =>
  useQuery({
    queryKey: ["useGetOrderReason"],
    queryFn: async () => {
      const response = await OrderApi.getCancelReason()
      return response.data
    },
    retry: 1,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  })

export const useGetListOrderM26Infinity = (params: any) => {
  return useInfiniteQuery({
    enabled: params.statuses ? (params.statuses.includes("NEW") || params.statuses.includes("new") || params.statuses.includes("CANCELED") ? true : false) : false,
    initialPageParam: 0,
    queryKey: ["list_order_m26_infinity", params],
    refetchOnWindowFocus: false,
    queryFn: async ({ pageParam }) => {
      const rs = await OrderApi.getListM26({
        ...params,
        page: pageParam,
        isOnly1688Marketplace: false,
      })

      return {
        data: rs?.data,
        pageCount: Number(rs?.headers["x-page-count"]),
        pageNumber: Number(rs?.headers["x-page-number"]),
        pageSize: Number(rs?.headers["x-page-size"]),
        totalCount: Number(rs?.headers["x-total-count"]),
      }
    },
    getNextPageParam: (lastPage: any) => {
      if (isEmpty(lastPage?.data)) {
        return undefined
      }
      return lastPage.pageNumber < lastPage.pageCount ? lastPage.pageNumber + 1 : undefined
    },
  })
}

export const useGetDetailOrderM26 = (code: string, enableOn: boolean) =>
  useQuery({
    queryKey: ["order.detail", code],
    queryFn: () => OrderApi.getDetailOrderM26(code),
    enabled: enableOn,
  })

export const useGetDetailOrderNewM26 = (code: string, enableOn: boolean) =>
  useQuery({
    queryKey: ["useGetDetailOrderNewM26", code],
    queryFn: () => OrderApi.getDetailOrderNewM26(code),
    enabled: enableOn,
  })

export const useUpdateDetailOrderM26 = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["order.update"],
    mutationFn: (data: { code: string; body: DraftOrderUpdateCommand }) => OrderApi.updateOrderDetailM26(data.code, data.body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["order.detail"] })
    },
    onError: (errors: any) => {
      message.error(errors?.response?.data?.message || "Failure")
    },
  })
}

export const useGetDetailOrderM1 = (code: string, enableOn: boolean) =>
  useQuery({
    queryKey: ["order.detail_m1", code],
    queryFn: () => OrderApi.getDetailOrderM1(code),
    enabled: enableOn,
    retry: 1,
  })

export const useGetDetailOrderM1Items = (code: string, enableOn: boolean) =>
  useQuery({
    queryKey: ["order.detail_m1_items", code],
    queryFn: () => OrderApi.getDetailOrderM1Items(code),
    enabled: enableOn,
  })

export const useGetDetailOrderM1Milestones = (code: string, enableOn: boolean, status?: string) =>
  useQuery({
    queryKey: ["order.detail_m1_milestones", code, status],
    queryFn: () => OrderApi.getDetailOrderM1Milestones(code),
    enabled: enableOn,
    retry: 1,
  })

export const useGetDetailOrderM1Fees = (code: string, enableOn: boolean) =>
  useQuery({
    queryKey: ["order.detail_m1_fees", code],
    queryFn: () => OrderApi.getDetailOrderM1Fees(code),
    enabled: enableOn,
  })

export const useGetDetailOrderM1Package = (code: string, enableOn: boolean) =>
  useQuery({
    queryKey: ["order.detail_m1_packages", code],
    queryFn: () => OrderApi.getDetailOrderM1Packages(code),
    enabled: enableOn,
    retry: 1,
  })

export const useGetPackageMilestones = (code: string, enableOn: boolean) =>
  useQuery({
    queryKey: ["order.package_milestones", code],
    queryFn: () => OrderApi.getPackageMilestones(code),
    enabled: enableOn,
  })

export const useGetClaimOrder = (code: string, params: ClaimQuery) =>
  useQuery({
    queryKey: ["order.claim_list", code],
    queryFn: () => OrderApi.getClaimOrderM1(code, params),
    enabled: !!code,
  })

export const useGetTransactionHistoryOrder = (params: { code: string; walletCode: string }, enabledOn: boolean) =>
  useQuery({
    queryKey: ["order.transaction_list", params],
    queryFn: () => OrderApi.getTransactionHistoryOrder(params),
    enabled: enabledOn,
  })

export const useOrderCommentQuery = (code: string, params: CommentCriteria, enabled?: boolean) => {
  const { setMessage } = useMessageNotification()
  return useQuery({
    queryKey: ["get-order-comment", params],
    queryFn: async ({ queryKey }) => {
      try {
        const response = await OrderApi.getOrderM1Comments(code as string, queryKey[1] as CommentCriteria)
        if (response) return response
      } catch (error: any) {
        if (error.response?.data?.status === 500) {
          setMessage("Đã có lỗi xảy ra. Vui lòng thử lại sau")
        }
      }
    },
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: enabled ?? true,
  })
}

export const useCreateOrderComment = (code: string) => {
  return useMutation({
    mutationKey: ["create-order-comment"],
    mutationFn: async (payload: FormData) => {
      return await OrderApi.createOrderM1Comments(code, payload)
    },
  })
}

export const useCancelOrderUtxnk = () => {
  return useMutation({
    mutationKey: ["order.cancle-order-utxnk"],
    mutationFn: async (code: string) => {
      return await OrderApi.cancelOrderUtxnk(code, {
        reasonCode: "",
        comment: "",
        eiOrder: true,
      })
    },
  })
}

export const useCancelOrder = (code: string) => {
  return useMutation({
    mutationKey: ["useCancelOrder"],
    mutationFn: async (payload: any) => {
      return await OrderApi.cancelOrder(code, {
        ...payload,
      })
    },
  })
}

export const usePackageStatusNameMapping = () => {
  const packageStatusQuery = useGetPublicPackageStatus()

  return useMemo(() => {
    const packageStatuses = packageStatusQuery.data
    let result: Record<string, string> = {}
    if (packageStatuses && packageStatuses?.data?.length > 0) {
      result = packageStatuses?.data?.reduce((acc: Record<string, string>, { code, name }: OrderStatusView) => {
        acc[code] = name
        return acc
      }, {})
    }

    return result
  }, [packageStatusQuery])
}

export const useGetListMidMile = () => {
  return useQuery({
    queryKey: ["get-list-mid-mile"],
    queryFn: () => OrderApi.getListMidMileM26(),
  })
}

export const useConfirmReceived = ({ orderCode, onSuccess, queryKey }: { orderCode: string; onSuccess?: () => void; queryKey?: string }) => {
  const queryClient = useQueryClient()
  const { setMessage } = useMessageNotification()
  return useMutation({
    mutationKey: ["confirm-received"],
    mutationFn: () => OrderApi.getConfirmReceived(orderCode),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] })
      setMessage("Xác nhận đã nhận hàng thành công")
      onSuccess && onSuccess()
    },
    onError: (err: any) => {
      if (err?.response?.data?.title == "order_status_not_allow") {
        return setMessage("Đơn hàng đã được xác nhận. Vui lòng kiểm tra lại")
      }
      setMessage(err?.response?.data?.message || "Vui lòng thử lại sau")
    },
  })
}

export const useGetOrderCoupons = ({ code }: { code: string }) => {
  return useQuery({
    queryKey: ["get-order-coupons"],
    queryFn: () => OrderApi.getOrderCoupons(code),
    refetchInterval: false,
  })
}

export const useGetOrderLieferschiene = (arg: { code: string; enabledOn: boolean }) => {
  return useQuery({
    queryKey: ["order-lieferschiene", arg],
    queryFn: () => OrderApi.getOrderLieferschiene(arg.code),
    refetchInterval: false,
    enabled: arg.enabledOn,
  })
}

export const useGetOrderLieferschieneDetail = (arg: { code: string; lieferCode: any; enabledOn: boolean }) => {
  return useQuery({
    queryKey: ["order-lieferschiene-detail", arg],
    queryFn: () => OrderApi.getOrderLieferschieneDetail({ code: arg?.code, lieferCode: arg?.lieferCode }),
    refetchInterval: false,
    enabled: arg.enabledOn,
  })
}

export const useOrderLiefecheineFee = (code: string) => {
  return useQuery({
    queryKey: ["useOrderLastmileFee", code],
    queryFn: async ({ queryKey }) => {
      const res = await OrderApi.getOrderLiefercheineFinance(queryKey[1])
      return res.data
    },
    refetchOnWindowFocus: false,
  })
}

export const useReBuyCart = () => {
  return useMutation({
    mutationKey: ["useReBuyCart"],
    mutationFn: async (payload: { code: string; data: { force: boolean } }) => {
      return await OrderApi.reBuy(payload.code, payload.data)
    },
  })
}

export const useOrderTransportsFee = (code: string) => {
  return useQuery({
    queryKey: ["useOrderTransportsFee", code],
    queryFn: async () => {
      const res = await OrderApi.getOrderDomesticTransportsFee(code)
      return res.data
    },
    enabled: !!code,
    refetchOnWindowFocus: false,
  })
}
