import { ItemSection } from "./ItemSection"
import { LoadingNotification } from "./Loading"
import { flattenDeep, isEmpty, last, map } from "lodash"
import { useSearchParams } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import InfiniteScroll from "react-infinite-scroll-component"
import { useGetListNotificationsInfinity } from "@/hook/useNotifications"
import { IContent } from "@/type/Notifications"

export const ListNotificationSection = () => {
  const type = useSearchParams()

  const {
    data: dataNotifications,
    isLoading,
    isFetching,
    fetchNextPage,
  } = useGetListNotificationsInfinity({
    type: type.get("type")?.toString() || "",
  })

  const notificationsContent = useMemo(() => flattenDeep(dataNotifications?.pages?.map((e: any) => e.data.content!)), [dataNotifications?.pages])
  const totalElements = useMemo(() => (!isEmpty(dataNotifications?.pages) ? last(dataNotifications?.pages)?.data?.totalElements : 0), [dataNotifications])
  const [isLoadingTimeOut, setIsLoadingTimeout] = useState<boolean>(true)

  const loadMoreData = async () => {
    if (isLoading || isFetching) {
      return
    }
    await fetchNextPage()
  }

  useEffect(() => {
    setIsLoadingTimeout(true)
    setTimeout(() => {
      setIsLoadingTimeout(false)
    }, 1500)
  }, [type])

  return (
    <div className="pb-16">
      {(isFetching || isLoading || isLoadingTimeOut) && isEmpty(notificationsContent) ? (
        <div className="px-2 mt-2">
          <LoadingNotification />
        </div>
      ) : (
        <>
          {!isEmpty(notificationsContent) ? (
            <InfiniteScroll
              next={loadMoreData}
              dataLength={notificationsContent?.length as number}
              hasMore={notificationsContent.length < totalElements}
              loader={
                (notificationsContent?.length < totalElements && notificationsContent?.length != 0 && isLoadingTimeOut) || isEmpty(notificationsContent) ? (
                  <div className="px-2">
                    <LoadingNotification />
                  </div>
                ) : (
                  false
                )
              }
              scrollableTarget={"scrollableDiv"}
            >
              <div className="flex flex-col gap-2 p-2">
                {map(notificationsContent, (item: IContent, index: number) => (
                  <ItemSection item={item} key={index} />
                ))}
              </div>
            </InfiniteScroll>
          ) : (
            <div className="flex flex-col items-center mt-24">
              <img src="./icons/empty_claim.png" className="w-24" alt="empty" />
              <div className="text-gray_700 text-sm mt-4">Chưa có thông báo</div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
