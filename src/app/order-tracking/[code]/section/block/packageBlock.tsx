import { Drawer, Timeline } from "antd"
import dayjs from "dayjs"
import { get, map } from "lodash"
import { useEffect, useMemo, useState } from "react"
import { TimelineDetailOrderTracking } from "@app/order-tracking/[code]/section/style"
import { drawerStyle } from "@app/orders/[code]/section/style"
import { faBoxOpenFull, faTruckFast, faXmark } from "@fortawesome/pro-light-svg-icons"
import { faChevronRight } from "@fortawesome/pro-regular-svg-icons"
import { faCircle } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetListMidMile, useGetPackageMilestones, usePackageStatusNameMapping } from "@hook/useOrder"

interface IProps {
  package: any
}

const colors = {
  active: "#3AA175",
  subTitle: "#1A1A1A",
  pending: "#B1B1B1",
}

const dots = {
  active: <FontAwesomeIcon icon={faTruckFast} className={"w-[12px] h-[12px] text-[11px] leading-[12px]"} />,
  start: <FontAwesomeIcon icon={faBoxOpenFull} className={"w-[12px] h-[12px] text-[11px] leading-[12px]"} />,
  pending: <FontAwesomeIcon icon={faCircle} className={"w-[8px] h-[8px] text-[11px] leading-[12px] text-alabaster-100"} />,
}

export const PackageBlock = (props: IProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const statusNameMap = usePackageStatusNameMapping()
  const { data: packageMilestonesResponse } = useGetPackageMilestones(props?.package?.code || "", Boolean(props?.package?.code))
  const { data: dataListMidMile } = useGetListMidMile()

  const dataMidMileLogistics = useMemo(() => {
    const _courier = map(props?.package?.midMiles, (item) => item?.courier)
    return dataListMidMile?.data?.find((itemMidMile: any) => itemMidMile?.code === _courier.find((item: any) => item))
  }, [dataListMidMile, props?.package?.midMiles])

  const dataTimeline = useMemo(() => {
    return packageMilestonesResponse?.data?.map((item: any, index: number) => ({
      color: index === 0 || index === packageMilestonesResponse?.data?.length - 1 ? colors?.active : colors?.pending,
      dot: index === packageMilestonesResponse?.data?.length - 1 ? dots?.start : index === 0 ? dots?.active : dots?.pending,
      label: <p className={`m-0 text-[12px] leading-[16px] text-${index === 0 ? "gray_900" : "gray_300"} mt-2 mr-2`}>{dayjs(item?.timestamp).format("YYYY-MM-DD HH:mm:ss")}</p>,
      children: (
        <div className={"pt-[4px]"}>
          <p className={`m-0 text-[12px] leading-[16px] text-${index === 0 ? "green_900" : "gray_300"} ${index === 0 ? "font-[590]" : ""} mt-1`}>{get(statusNameMap, item?.status)}</p>
        </div>
      ),
    }))
  }, [packageMilestonesResponse?.data, statusNameMap])

  useEffect(() => {
    const body = document.querySelector("body")
    if (body) {
      if (isOpen) {
        body.classList.add("overflow-hidden")
      } else {
        body.classList.remove("overflow-hidden")
      }
    }
  }, [isOpen])

  return (
    <>
      <div className={"bg-white p-3 rounded-xl flex flex-col gap-2"} onClick={() => setIsOpen(true)}>
        <p className={"text-[12px] text-[#7D7E7E] leading-5 m-0 flex items-center"}>
          Kiện: <span className={"ml-1 text-[#1A1A1A] font-[590]"}>#{props?.package?.code}</span>
          <FontAwesomeIcon icon={faChevronRight} className="text-sm text-gray_900 ml-1" />
        </p>

        {dataMidMileLogistics && (
          <span className="text-gray_300 font-normal text-xs leading-[18px]">
            Vận chuyển bởi: <span className="font-medium">{dataMidMileLogistics?.name}</span>
          </span>
        )}
        <div>
          <TimelineDetailOrderTracking
            className={"mt-1"}
            items={[
              {
                color: "#3AA175",
                dot: <FontAwesomeIcon icon={faTruckFast} className={"w-[14px] h-[14px] text-[11px] leading-[12px]"} />,
                children: (
                  <div className={"block"}>
                    <p className={"text-[12px] text-[#3AA175] leading-[20px] m-0 "}>{get(statusNameMap, props?.package?.status)}</p>
                    <p className={"text-[10px] text-[#5A5A5A] leading-[16px] m-0 "}>{dayjs(packageMilestonesResponse?.data[0]?.timestamp).format("YYYY-MM-DD HH:mm:ss")}</p>
                  </div>
                ),
              },
              {},
            ]}
          />
        </div>
      </div>

      <Drawer rootClassName={drawerStyle} placement={"bottom"} closable={false} onClose={() => setIsOpen(false)} open={isOpen} key={"bottom"}>
        <div className="w-full flex relative mb-4">
          <div className="font-semibold text-base mx-auto w-fit">
            Kiện hàng <span className={"text-primary"}>#{props?.package?.code}</span>
          </div>
          <FontAwesomeIcon onClick={() => setIsOpen(false)} className=" absolute top-0 bottom-0 my-auto  right-0 text-[20px] text-gray_300" icon={faXmark} />
        </div>
        <div className={"max-h-[calc(100vh-50vh)] h-[calc(100vh-50vh)] max-w-full overflow-y-auto overflow-x-hidden"}>
          <Timeline className="[&.ant-timeline>.ant-timeline-item>.ant-timeline-item-head]:mt-1" mode={"left"} items={dataTimeline} />
        </div>
        <button
          onClick={() => {
            setIsOpen(false)
          }}
          className="text-sm text-white rounded-lg bg-primary w-full h-[38px] mt-4 mb-2"
        >
          Xác nhận
        </button>
      </Drawer>
    </>
  )
}
