import { useMessageNotification } from "./useMessageNotification"
import { isEmpty } from "lodash"
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { NotificationApi } from "@/api/Client/Notifications"
import { Info } from "@/type/Notifications"

export const useGetListNotificationsInfinity = (params?: any) => {
  return useInfiniteQuery({
    initialPageParam: 0,
    retry: 1,
    queryKey: ["list_notifications_infinity", params],
    refetchOnWindowFocus: false,
    queryFn: async ({ pageParam = 0 }) => {
      const rs = await NotificationApi.getNotifications({
        size: 99,
        ...params,
        page: pageParam,
      })

      return {
        data: rs?.data,
        pageCount: Number(rs.data.totalPages),
        pageNumber: Number(rs.data.pageable?.pageNumber),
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

export const useGetUnreadCountNotifications = (enabled?: boolean) => {
  return useQuery({
    queryKey: ["unread_count_notifications"],
    queryFn: async () => {
      const rs = await NotificationApi.getUnreadCountNotifications()
      return rs?.data
    },
    enabled: enabled,
  })
}

export const usePostReadNotification = () => {
  const { setMessage } = useMessageNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["post_read_notification"],
    mutationFn: async () => {
      const rs = await NotificationApi.postReadNotification()
      return rs?.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["list_notifications_infinity"],
      }),
        queryClient.invalidateQueries({
          queryKey: ["unread_count_notifications"],
        }),
        setMessage("Đánh dấu đã đọc toàn bộ thông báo")
    },
  })
}

export const useUpdateReadNotification = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["update_read_notification"],
    mutationFn: async (id: string) => {
      const rs = await NotificationApi.updateReadNotification(id)
      return rs?.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["list_notifications_infinity"],
      }),
        queryClient.invalidateQueries({
          queryKey: ["unread_count_notifications"],
        })
    },
  })
}

export const useUpdateSettingNotifications = () => {
  const { setMessage } = useMessageNotification()
  return useMutation({
    mutationKey: ["update_setting_notifications"],
    mutationFn: async (data: Info[]) => {
      const rs = await NotificationApi.updateSettingNotification(data)
      return rs?.data
    },
    onSuccess: () => {
      setMessage("Cập nhật cài đặt thông báo thành công")
    },
    onError: () => {
      setMessage("Cập nhật cài đặt thông báo thất bại")
    },
  })
}

export const useGetInfoNotifications = () => {
  return useQuery({
    queryKey: ["info_setting_notifications"],
    queryFn: async () => {
      const rs = await NotificationApi.getInfoNotification()
      return rs?.data
    },
  })
}
