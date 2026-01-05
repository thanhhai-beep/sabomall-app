"use client"

import { LoadingOrderTracking } from "../section/LoadingOrderTracking"
import { groupBy, isEmpty } from "lodash"
import { useParams } from "next/navigation"
import queryString from "query-string"
import React, { useEffect, useState } from "react"
import { InfoSection } from "@app/order-tracking/[code]/section/infoSection"
import { ListPackageSection } from "@app/order-tracking/[code]/section/listPackageSection"
import { TitlePage } from "@component/TitlePage"
import { faAngleLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetDetailOrderM1Package } from "@hook/useOrder"

export const ContainerDetailOrderTracking = () => {
  const { code } = useParams()
  const urlQuery = queryString?.parse(window.location.search)
  const orderCode = urlQuery["orderCode"] as string
  const { data: detailOrderM1PackagesResponse, isLoading } = useGetDetailOrderM1Package(orderCode, !!orderCode && orderCode !== "")
  const [dataOrderTracking, setDataOrderTracking] = useState<any[]>([])

  useEffect(() => {
    if (!isEmpty(detailOrderM1PackagesResponse?.data)) {
      const data: any = detailOrderM1PackagesResponse?.data
      const groupOrderTracking = Object.entries(groupBy(data, "trackingNumber")).map((el) => ({ code: el[0], packages: el[1] }))
      setDataOrderTracking(groupOrderTracking)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detailOrderM1PackagesResponse])

  return (
    <div className="flex flex-col h-full w-screen bg-[#f6f6f6] min-h-screen">
      <TitlePage
        className={"bg-white border-[1px] border-solid border-[#F6F6F6]"}
        title={"Thông tin vận chuyển"}
        leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-[#1A1A1A] font-light"} onClick={() => window.history.back()} />}
      />
      {isLoading ? (
        <LoadingOrderTracking />
      ) : (
        <div className={"mt-10 grid grid-cols-1 gap-2 "}>
          <InfoSection code={code} dataOrderTracking={dataOrderTracking} />
          <ListPackageSection code={code} dataOrderTracking={dataOrderTracking} />
        </div>
      )}
    </div>
  )
}
