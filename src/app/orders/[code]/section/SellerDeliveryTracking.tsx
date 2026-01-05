import SellerDeliveryTrackingLoading from "./SellerDeliveryTrackingLoading"
import { Steps, Timeline } from "antd"
import classNames from "classnames"
import dayjs from "dayjs"
import { useCallback } from "react"
import { css } from "@emotion/css"
import { faHandHoldingBox, faSquareCheck, faTruck } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetAlibabaMilestones } from "@/hook/useAlibabaTransport"
import { AlibabaMilestoneView, AlibabaTransportView, LogisticsStep } from "@/type/AlibabaTransport"

const milestoneIconMapping: { [key: number | string]: any } = {
  0: faHandHoldingBox,
  1: faTruck,
  2: faSquareCheck,
}

type SellerDeliveryTrackingProps = {
  data: AlibabaTransportView[]
  loadingData: boolean
}

function SellerDeliveryTracking(props: SellerDeliveryTrackingProps) {
  const { data, loadingData } = props
  const { data: transportMilestones } = useGetAlibabaMilestones()

  return (
    <>
      <section className="flex flex-col gap-2">
        {!loadingData && data?.map((ele) => <TrackingItem key={ele.trackingNumber} item={ele} transportMilestones={transportMilestones || []} />)}
        {loadingData && Array.from({ length: 2 }, (_, index) => index).map((ele) => <SellerDeliveryTrackingLoading key={ele} />)}
      </section>
    </>
  )
}

export default SellerDeliveryTracking

const TrackingItem = ({ item, transportMilestones }: { item: AlibabaTransportView; transportMilestones: AlibabaMilestoneView[] }) => {
  const handleDetectCurrentProgress = useCallback(
    (milestone: AlibabaMilestoneView) => {
      const transportTempData = [...item.logisticsSteps]
      let found = false
      transportTempData.map(({ remark }) => {
        for (let i = 0; i < milestone.description.length; i++) {
          if (remark.indexOf(milestone.description[i]) !== -1) {
            found = true
            break
          }
        }
      })
      if (found) return "finish"
      // else if (!found && idx < arr.length - 1) return "progress"
      else return "wait"
    },
    [item]
  )

  return (
    <section className="p-2 bg-white flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs">
          <span className="text-gray_600 leading-[18px]">Mã Logistic</span>
          <span>{item.logisticsId}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray_600 leading-[18px]">Mã vận đơn</span>
          <span>{item.logisticsBillNo}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray_600 leading-[18px]">Công ty CPN</span>
          <span>{item.logisticsCompanyName}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray_600 leading-[18px]">Thời gian phát hàng</span>
          <span>{dayjs(item.logisticsSteps[0].acceptTime).format("HH:mm:ss DD-MM-YYYY")}</span>
        </div>
      </div>

      <div className="">
        <Steps
          responsive={false}
          size="small"
          labelPlacement="vertical"
          // progressDot
          items={transportMilestones.map((ele, idx) => ({
            title: ele.name,
            // icon: milestoneIconMapping[ele.position],
            icon: <FontAwesomeIcon icon={milestoneIconMapping[idx]} />,
            status: handleDetectCurrentProgress(ele) as "finish" | "process" | "wait",
          }))}
          className={classNames(transportMilestoneStepCustom, "w-[99%]")}
        />
      </div>

      <div className="rounded-2xl bg-gray_50 p-2 pt-4">
        <Timeline
          className={classNames(trackingTimelineCustom)}
          mode="left"
          items={item.logisticsSteps
            .map((ele: LogisticsStep, idx: number, arr: LogisticsStep[]) => ({
              label: dayjs(ele.acceptTime).format("HH:mm:ss DD-MM-YYYY"),
              children: ele.remark,
              color: idx === arr.length - 1 ? "#007574" : "#EFEFEF",
            }))
            .reverse()}
        />
      </div>
    </section>
  )
}

const trackingTimelineCustom = css({
  ".ant-timeline-item-label": {
    width: `calc(40% - 12px) !important`,
    fontSize: `12px`,
  },
  ".ant-timeline-item-tail": {
    insetInlineStart: `42% !important`,
    borderInlineStart: `1px solid rgba(5, 5, 5, 0.06)`,
  },
  ".ant-timeline-item-content": {
    insetInlineStart: `calc(42% - 4px) !important`,
    width: `calc(50%) !important`,
    fontSize: `12px`,
  },
  ".ant-timeline-item-head": {
    backgroundColor: "transparent !important",
    border: `5px solid transparent`,
    marginInlineStart: `-32px !important`,
  },
})

const transportMilestoneStepCustom = css({
  ".ant-steps-item": {
    width: `33%`,
  },
  ".ant-steps-item-title": {
    fontSize: `12px !important`,
  },
  ".ant-steps-item-content": {
    width: `125px !important`,
    marginTop: `0 !important`,
  },
  ".ant-steps-icon": {
    fontSize: `20px !important`,
  },
  ".ant-steps-item-finish": {
    ".ant-steps-item-content >.ant-steps-item-title": {
      color: `#FF4000 !important`,
    },
  },
  ".ant-steps-item-progress": {
    ".ant-steps-item-content >.ant-steps-item-title": {
      color: `#FF4000 !important`,
    },
  },
})
