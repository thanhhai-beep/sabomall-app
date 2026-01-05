import { Image } from "antd"
import dayjs from "dayjs"

interface IProps {
  orderCode: string
  orderStatus: string
  orderImage: string
  time: string
  statusNameMap: any
}

export const OrderInfoSection = (props: IProps) => {
  return (
    <div className={"bg-white w-full p-2 flex item-center gap-4"}>
      <div className="w-[64px] h-[64px] rounded-xl relative aspect-square">
        <Image src={props?.orderImage} className={"object-contain rounded w-full h-full"} alt={`${props?.orderCode}`} />
      </div>

      <div className={"flex flex-col justify-start items-start h-full"}>
        <p className={"text-[#1A1A1A] text-sm m-0 mb-[2px]"}>{`Mã đơn: ${props?.orderCode}`}</p>
        <p className={"text-primary text-xs leading-[18px] m-0 mb-[6px]"}>{props?.statusNameMap ? props?.statusNameMap[props?.orderStatus] : ""}</p>
        <p className={"text-[#7D7E7E] text-xs leading-[18px] m-0"}>{dayjs(props?.time).format("YYYY-MM-DD HH:mm:ss")}</p>
      </div>
    </div>
  )
}
