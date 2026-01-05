"use client"

import { Skeleton } from "antd"
import dayjs from "dayjs"
import { find, isEmpty } from "lodash"
import { useParams, useSearchParams } from "next/navigation"
import React, { useEffect, useMemo } from "react"
import { faAngleLeft, faBoxOpenFull } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { TitlePage } from "@/component/TitlePage"
import { useCurrency } from "@/hook/currency"
import { useGetOrderLieferschiene, useGetOrderLieferschieneDetail } from "@/hook/useOrder"
import { IDetailLieferschiene, ILieferschiene } from "@/type/Order"

export const OrderDeliveryNoteDetail: React.FC = () => {
  const { code } = useParams()
  const searchParam = useSearchParams()

  const { data: dataDetail, isLoading: loadingDetail } = useGetOrderLieferschieneDetail({ code: searchParam?.get("orderCode") || "", lieferCode: code || "", enabledOn: !!code })
  const { data: deliveryNoteRes, isLoading: loadingDelivery } = useGetOrderLieferschiene({ code: searchParam?.get("orderCode") || "", enabledOn: !!searchParam?.get("orderCode") })
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const currentDeliveryNote: any = useMemo(() => (!isEmpty(deliveryNoteRes?.data) ? find(deliveryNoteRes?.data, { lieferCode: code }) : ({} as ILieferschiene)), [code, deliveryNoteRes?.data])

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
      <TitlePage title="Chi tiết phiếu giao" leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-lg text-gray_900 font-light"} onClick={() => window.history.back()} />} />
      <div className="px-2 mt-10">
        {!loadingDelivery ? (
          <div className="p-2 rounded-xl mt-2">
            <div className="flex justify-between">
              <div className="flex items-center">
                <span className="text-xs font-medium text-gray_900">Phiếu giao</span>
                <span className="text-xs font-medium text-primary ml-1">{currentDeliveryNote?.lieferCode}</span>
              </div>
              <span className={`text-xs text-white px-3 py-1 rounded-lg  ${renderStatus(currentDeliveryNote?.status)?.bg}`}>{renderStatus(currentDeliveryNote?.status)?.title}</span>
            </div>
            <div className="flex justify-between mt-0.5">
              <span className="text-[10px] text-gray_600">{currentDeliveryNote?.issueDate ? dayjs(currentDeliveryNote?.issueDate).format("YYYY-MM-DD HH:mm:ss") : ""}</span>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs text-gray_600">Tổng cân nặng tịnh</span>
              <span className="text-xs text-gray_900">{formatOriginCurrency(currentDeliveryNote?.totalWeight, false)?.formattedAmount} kg</span>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs text-gray_600">Tổng thu</span>
              <div className="">
                <span className="text-sm text-primary">{formatOriginCurrency(currentDeliveryNote?.totalAmount)?.formattedAmount}</span>
                <span className="text-xs text-gray_600 ml-1">({convertOriginToTargetCurrency(currentDeliveryNote?.totalAmount)?.formattedAmount})</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-2 rounded-xl grid gap-y-1 mt-2">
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
        )}
        {!loadingDetail ? (
          <div className="mt-2 bg-white rounded-xl p-2 grid gap-y-4">
            {dataDetail?.data?.map((iDetail: IDetailLieferschiene, iDetailIndex: number) => (
              <div key={iDetailIndex} className={`grid gap-y-2 ${iDetailIndex < dataDetail?.data?.length - 1 ? "border-b border-neutral_300 pb-4" : ""}`}>
                <div className="flex items-center">
                  <span className="text-xs text-gray_900">Đơn hàng</span>
                  <span className="text-xs text-primary font-medium ml-1">{iDetail?.orderCode}</span>
                </div>
                <div className="flex items-start">
                  <FontAwesomeIcon icon={faBoxOpenFull} className="text-sm text-gray_600 mt-1" />
                  <div className="ml-2 grid gap-y-1">
                    {iDetail?.packageDetailViews?.map((iPack, iPackage: number) => (
                      <div key={iPackage}>
                        <span className="text-xs text-gray_600">Kiện hàng</span>
                        <span className="text-xs text-gray_900 ml-1">{iPack?.packageCode}</span>
                        <span className="text-xs text-gray_600 ml-1">({formatOriginCurrency(Number(iPack?.weight), false)?.formattedAmount}kg)</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray_50 rounded-[4px] p-2 grid gap-y-1">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray_600">COD</span>
                    <div>
                      <span className="text-xs text-gray_900">{formatOriginCurrency(iDetail?.totalUnpaid, true)?.formattedAmount}</span>
                      <span className="text-xs text-gray_600 ml-1">({convertOriginToTargetCurrency(iDetail?.totalUnpaid, true)?.formattedAmount})</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray_600">Phí Lastmile</span>
                    {Number(iDetail?.lastmite) > 0 ? (
                      <div>
                        <span className="text-xs text-gray_900">{formatOriginCurrency(iDetail?.lastmite, true)?.formattedAmount}</span>
                        <span className="text-xs text-gray_600 ml-1">({convertOriginToTargetCurrency(iDetail?.lastmite, true)?.formattedAmount})</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray_600">Miễn phí</span>
                    )}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray_600">Phí thu hộ</span>
                    {Number(iDetail?.codFee) > 0 ? (
                      <div>
                        <span className="text-xs text-gray_900">{formatOriginCurrency(iDetail?.codFee, true)?.formattedAmount}</span>
                        <span className="text-xs text-gray_600 ml-1">({convertOriginToTargetCurrency(iDetail?.codFee, true)?.formattedAmount})</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray_600">Miễn phí</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-2 bg-white rounded-xl p-2">
            {Array.from({ length: 3 })?.map((item, index: number) => (
              <div key={index} className="grid gap-y-1 pb-4 border-b border-neutral_300 mt-4">
                <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[169px]" />
                <div className="flex">
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[67px]" />
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[67px] ml-1" />
                </div>
                <div className="flex">
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[67px]" />
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[67px] ml-1" />
                </div>
                <div className="flex justify-between">
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[96px]" />
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[96px]" />
                </div>
                <div className="flex justify-between">
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[96px]" />
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[96px]" />
                </div>
                <div className="flex justify-between">
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[96px]" />
                  <Skeleton.Button active className="h-5 rounded-xl bg-gray_650 w-[96px]" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
