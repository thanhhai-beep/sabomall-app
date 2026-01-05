import dayjs from "dayjs"
import { TimelineModalOrderStatus } from "@app/orders/[code]/section/style"
import { faCircle, faCircleCheck } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface IProps {
  statuses: { code: string; time: string }[]
  isIEOrder?: boolean
}

export const OrderStatusSection = (props: IProps) => {
  const { statuses, isIEOrder } = props

  const colors = {
    active: "#3AA175",
    subTitle: "#1A1A1A",
    pending: "#B1B1B1",
  }

  const dots = {
    active: <FontAwesomeIcon icon={faCircleCheck} className={"w-[12px] h-[12px] text-[11px] leading-[12px]"} />,
    pending: <FontAwesomeIcon icon={faCircle} className={"w-[8px] h-[8px] text-[11px] leading-[8px] text-[#efefef]"} />,
  }

  const renderLabel = (index: number) => {
    return (
      <p className={"text-[12px] text-[#B1B1B1] leading-[16px] m-0 mt-1 mr-1"}>{`${
        statuses?.length >= index ? `${dayjs(statuses[index - 1]?.time).format("YYYY-MM-DD HH:mm:ss")}` : "Chưa xác định"
      }`}</p>
    )
  }

  const renderChildren = (index: number, title: string, desc: string) => {
    return (
      <div className={"pt-[3px]"}>
        <p className={`text-[14px] text-[${statuses?.length === index ? colors?.active : colors.pending}] ${statuses?.length === index ? "font-[510]" : ""} m-0 leading-[20px]  mb-1`}>{title}</p>
        {statuses?.length >= index && <p className={`text-[12px] leading-[18px] text-[${statuses?.length === index ? colors?.subTitle : colors.pending}] m-0`}>{desc}</p>}
      </div>
    )
  }

  return (
    <>
      <TimelineModalOrderStatus
        mode={"left"}
        items={[
          {
            color: statuses?.length === 5 ? colors?.active : colors.pending,
            dot: statuses?.length === 5 ? dots?.active : dots.pending,
            label: renderLabel(5),
            children: renderChildren(5, "Đã nhận hàng", "Đơn hàng đã được gửi đến bạn"),
          },
          {
            color: statuses?.length === 4 ? colors?.active : colors.pending,
            dot: statuses?.length === 4 ? dots?.active : dots.pending,
            label: renderLabel(4),
            children: renderChildren(4, "Đang giao hàng", "Đơn hàng đã được bàn giao cho đơn vị vận chuyển"),
          },
          {
            color: statuses?.length === 3 ? colors?.active : colors.pending,
            dot: statuses?.length === 3 ? dots?.active : dots.pending,
            label: renderLabel(3),
            children: renderChildren(3, "Chờ giao hàng", "Người bán đang chuẩn bị hàng"),
          },
          {
            color: statuses?.length === 2 ? colors?.active : colors.pending,
            dot: statuses?.length === 2 ? dots?.active : dots.pending,
            label: renderLabel(2),
            children: renderChildren(2, "Chờ xử lý", "Đơn hàng đang được xử lý"),
          },
          {
            color: statuses?.length === 1 ? colors?.active : colors.pending,
            dot: statuses?.length === 1 ? dots?.active : dots.pending,
            label: renderLabel(1),
            children: isIEOrder ? renderChildren(1, "Chờ báo giá", "") : renderChildren(1, "Chờ thanh toán", "Đang chờ thanh toán cho đơn hàng"),
          },
        ]}
      />
    </>
  )
}
