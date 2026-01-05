"use client"

import { OrderTracking } from "./OrderTracking"
import SellerDeliveryTracking from "./SellerDeliveryTracking"
import classNames from "classnames"
import React, { useEffect, useMemo, useState } from "react"
import { faAngleRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetAlibabaTransport } from "@/hook/useAlibabaTransport"
import { useGetDetailOrderM1Package } from "@/hook/useOrder"

type LogisticsInformationProps = {
  code: string
}

function LogisticsInformation(props: LogisticsInformationProps) {
  const { code } = props
  const [activatedKey, setActivatedKey] = useState("sellerDelivery")
  const { data: alibabaTransportData, isLoading: alibabaTransportLoading } = useGetAlibabaTransport(code)
  const { data: detailOrderM1PackagesResponse, isLoading: orderPackagesLoading } = useGetDetailOrderM1Package(code, !!code && code !== "")

  const tabItems = [
    { key: "sellerDelivery", label: "Người bán giao", enabled: alibabaTransportData && alibabaTransportData.length > 0 },
    { key: "orderTracking", label: "Giao hàng quốc tế", enabled: detailOrderM1PackagesResponse && detailOrderM1PackagesResponse.data?.length > 0 },
  ]

  useEffect(() => {
    if (
      ((!alibabaTransportData || (alibabaTransportData && alibabaTransportData.length === 0)) && !alibabaTransportLoading) ||
      (detailOrderM1PackagesResponse && detailOrderM1PackagesResponse.data.length > 0)
    ) {
      setActivatedKey("orderTracking")
    }
  }, [alibabaTransportData, alibabaTransportLoading, orderPackagesLoading, detailOrderM1PackagesResponse])

  const handleRenderChildrens = useMemo(() => {
    switch (activatedKey) {
      case "sellerDelivery":
        return <SellerDeliveryTracking data={alibabaTransportData || []} loadingData={alibabaTransportLoading} />
      default:
        return <OrderTracking code={code} detailOrderM1PackagesResponse={detailOrderM1PackagesResponse} isLoading={orderPackagesLoading} />
    }
  }, [activatedKey, alibabaTransportData, detailOrderM1PackagesResponse, alibabaTransportLoading, orderPackagesLoading, code])

  return (
    <>
      <section>
        <div className="flex gap-1 my-2 ml-2">
          {!alibabaTransportLoading && !orderPackagesLoading ? (
            tabItems
              .filter((ele) => ele.enabled)
              .map((ele, idx, arr) => (
                <span
                  key={ele.key}
                  className={classNames("flex items-center", !activatedKey.localeCompare(ele.key) ? "font-medium text-primary " : " text-gray_600")}
                  onClick={() => setActivatedKey(ele.key)}
                >
                  {ele.label}
                  {idx === 0 && arr.length > 1 && (
                    <span className={classNames("ml-2 text-gray_600")}>
                      <i className="fa-regular fa-angle-right"></i>
                      <FontAwesomeIcon icon={faAngleRight} />
                    </span>
                  )}
                </span>
              ))
          ) : (
            <div className="animate-pulse flex w-full gap-2">
              <span className="h-5 bg-gray_800 flex w-1/3 rounded-xl"></span>
              <span className="h-5 bg-gray_800 flex w-1/3 rounded-xl"></span>
            </div>
          )}
        </div>
        <div>{handleRenderChildrens}</div>
      </section>
    </>
  )
}

export default LogisticsInformation
