"use client"

import { Image, Skeleton } from "antd"
import dayjs from "dayjs"
import { isEmpty } from "lodash"
import { useRouter, useSearchParams } from "next/navigation"
import React, { useEffect, useState } from "react"
import { faAngleLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { TitlePage } from "@/component/TitlePage"
import { useCurrency } from "@/hook/currency"
import { useGetOrderLieferschiene } from "@/hook/useOrder"
import { ICON_DELIVERY } from "@/public/icons"
import { ILieferschiene } from "@/type/Order"

export const OrderDeliveryNote: React.FC = () => {
  const router = useRouter()
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  const searchParam = useSearchParams()
  const { data: deliveryNoteRes, isLoading } = useGetOrderLieferschiene({ code: searchParam?.get("orderCode") || "", enabledOn: !!searchParam?.get("orderCode") })
  const [loadingFist, setLoadingFirst] = useState<boolean>(true)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setTimeout(() => {
      setLoadingFirst(false)
    }, 1000)
  }, [])

  const renderStatus = (status: string) => {
    switch (status) {
      case "Đã nhận":
        return {
          title: status,
          bg: "bg-green_900",
        }
      case "Chờ xử lý":
        return {
          title: status,
          bg: "bg-yellow_700",
        }
      case "Đang giao":
        return {
          title: status,
          bg: "bg-red_400",
        }
      case "Đã giao":
        return {
          title: status,
          bg: "bg-purple_100",
        }
      default: {
        return {
          title: "",
          bg: "",
        }
      }
    }
  }

  return (
    <div className="flex flex-col h-full w-screen bg-gray_50 min-h-screen">
      <TitlePage title="Phiếu giao hàng" leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-lg text-gray_900 font-light"} onClick={() => window.history.back()} />} />
      {!isLoading && !loadingFist ? (
        <div className="mt-10 px-2">
          {!isEmpty(deliveryNoteRes?.data) ? (
            <div>
              {deliveryNoteRes?.data?.map((item: ILieferschiene) => (
                <div onClick={() => router.push(`/order-delivery-note/${item?.lieferCode}?orderCode=${searchParam?.get("orderCode")}`)} key={item?.lieferCode} className="p-2 rounded-xl bg-white mt-2">
                  <div className="flex justify-between">
                    <div className="flex items-center">
                      <span className="text-xs font-medium text-gray_900">Phiếu giao</span>
                      <span className="text-xs font-medium text-primary ml-1">{item?.lieferCode}</span>
                    </div>
                    <span className={`text-xs text-white px-3 py-1 rounded-lg  ${renderStatus(item?.status)?.bg}`}>{renderStatus(item?.status)?.title}</span>
                  </div>
                  <div className="flex justify-between mt-0.5">
                    <span className="text-[10px] text-gray_600">{item?.issueDate ? dayjs(item?.issueDate).format("YYYY-MM-DD HH:mm:ss") : ""}</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-gray_600">Tổng cân nặng tịnh</span>
                    <span className="text-xs text-gray_900">{formatOriginCurrency(item?.totalWeight, false)?.formattedAmount} kg</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-gray_600">Tổng thu</span>
                    <div className="">
                      <span className="text-sm text-primary">{formatOriginCurrency(item?.totalAmount)?.formattedAmount}</span>
                      <span className="text-xs text-gray_600 ml-1">({convertOriginToTargetCurrency(item?.totalAmount)?.formattedAmount})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="pt-6 flex flex-col items-center h-screen overflow-hidden">
              <Image height={60} width={60} src={ICON_DELIVERY} preview={false} />
              <div className="mt-6 text-xs text-gray_600">Không có phiếu giao nào!</div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-10 px-2">
          {Array.from({ length: 3 })?.map((item: any, iIndex: number) => (
            <div className="p-2 rounded-xl bg-white grid gap-y-2 mt-2" key={iIndex}>
              <div className="flex justify-between">
                <Skeleton.Button active className="h-5 w-[169px] bg-gray_800 rounded-xl" />
                <Skeleton.Button active className="h-5 bg-gray_650 rounded-xl" />
              </div>
              <div className="flex justify-between">
                <Skeleton.Button active className="h-5 w-[96px] bg-gray_650 rounded-xl" />
              </div>
              <div className="flex justify-between">
                <Skeleton.Button active className="h-5 w-[96px] bg-gray_650 rounded-xl" />
                <Skeleton.Button active className="h-5 w-[101px] bg-gray_650 rounded-xl" />
              </div>
              <div className="flex justify-between">
                <Skeleton.Button active className="h-5 w-[96px] bg-gray_650 rounded-xl" />
                <Skeleton.Button active className="h-5 w-[101px] bg-gray_650 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
