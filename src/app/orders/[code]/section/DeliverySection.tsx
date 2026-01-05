import { groupBy, isEmpty } from "lodash"
import { useParams } from "next/navigation"
import React, { useEffect, useMemo, useState } from "react"
import { faAngleRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetDetailOrderM1Package, useQueryGetListOrderM1 } from "@hook/useOrder"

interface IProps {
  orderDetail: any
  status: any
}

export const DeliverySection = (props: IProps) => {
  const code = useParams()?.code as string
  const isM26Order = useMemo(() => ["NEW", "CANCELED"].includes(props?.status || ""), [props?.status])
  const { data: detailOrderM1PackagesResponse } = useGetDetailOrderM1Package(code || "", !!code && code !== "" && !isM26Order)
  const [dataOrderTracking, setDataOrderTracking] = useState<any[]>([])
  const { data: listOrderResponse } = useQueryGetListOrderM1({ query: code })

  useEffect(() => {
    if (!isEmpty(detailOrderM1PackagesResponse?.data)) {
      const data: any = detailOrderM1PackagesResponse?.data
      const groupOrderTracking = Object.entries(groupBy(data, "trackingNumber")).map((el) => ({ code: el[0], packages: el[1] }))
      setDataOrderTracking(groupOrderTracking)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detailOrderM1PackagesResponse])

  return (
    <div className={"bg-white w-full p-2"}>
      <div className={"flex gap-1 text-sm font-[510] items-center"}>
        <p className={"text-[#1A1A1A] m-0 grow"}>Thông tin vận chuyển</p>

        {!isEmpty(dataOrderTracking) && (
          <div className={"flex text-[#339DFF]"} onClick={() => (window.location.href = `/order-tracking?orderCode=${code}`)}>
            <p className={"text-xs leading-[16px] m-0 font-[400]"}>Tổng {listOrderResponse?.data[0]?.totalPackages} mã vận đơn</p>
            <FontAwesomeIcon icon={faAngleRight} className={"w-4 h-4"} />
          </div>
        )}
      </div>

      {isEmpty(dataOrderTracking) ? (
        <div className={"mt-2 w-full"}>
          <p className={"text-[12px] leading-5 text-[#7D7E7E] m-0"}>Đơn hàng chưa có thông tin vận chuyển</p>
        </div>
      ) : (
        <div className={"mt-2 w-full"}>
          {dataOrderTracking?.map((item: any, index: number) => (
            <div key={index}>
              <div className={"flex items-center gap-1 m-0"}>
                <p className={"m-0 text-[#1A1A1A] text-[14px] leading-5"}>Mã vận đơn:</p>
                <p className={"m-0 text-primary text-[14px] leading-5"}>{item?.code}</p>
                <p className={"m-0 text-[#B1B1B1] text-[12px] leading5"}>({item?.packages?.length} kiện hàng)</p>
              </div>
              {index !== dataOrderTracking?.length - 1 && <div className={"h-0 border-[0.5px] border-solid border-[#EBEBEB] my-3"}></div>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
