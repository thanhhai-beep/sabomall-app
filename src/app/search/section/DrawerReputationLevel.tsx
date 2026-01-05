import { Drawer } from "antd"
import Image from "next/image"
import { Button } from "@component/DesignSystem/Basic"
import { Link } from "@component/Link"
import { faChevronRight } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type Props = {
  open: boolean
  onClose: () => void
}

export const DrawerReputationLevel = ({ open, onClose }: Props) => {
  return (
    <Drawer
      placement={"bottom"}
      title={null}
      footer={null}
      closeIcon={null}
      onClose={onClose}
      height={"auto"}
      destroyOnClose={true}
      open={open}
      classNames={{ body: " grid gap-4 text-xs p-4 ", content: "rounded-t-xl" }}
    >
      <div className=" rounded-lg flex-col gap-4  flex  text-xs text-gray_900">
        <div className={"flex justify-between items-center  "}>
          <p className={"flex m-0 font-semibold text-base gap-1 leading-[22px]"}>
            <Image src={"/icons/rank.png"} alt={""} width={20} height={20} />
            Cấp độ uy tín
          </p>
          <Link target={"_blank"} className={" text-gray_700"} href={"https://help.sabomall.com/huong-dan/huong-dan-chon-nha-cung-cap-uy-tin-tai-sabomall"}>
            Tìm hiểu thêm
            <FontAwesomeIcon className={"ml-1"} icon={faChevronRight} />
          </Link>
        </div>
        <div className={"flex flex-col gap-4 font-medium"}>
          <div className={"flex gap-1 items-center  leading-[18px] justify-start items-center "}>
            1.
            <Image src={"/icons/super_factory.png"} alt={""} width={16} height={16} />
            Siêu nhà máy
            <span className={"bg-gradient-to-r from-[#FF4000]  to-[#FF7500] font-normal bg-clip-text text-transparent"}>(Uy tín nhất)</span>
          </div>

          <div className={"flex gap-1  leading-[18px] justify-start items-center "}>
            2.
            <Image src={"/icons/powerful_merchants.png"} alt={""} width={16} height={16} />
            Shop Kim Ngưu
          </div>
          <div className={"flex gap-1 leading-[18px] justify-start items-center "}>
            3.
            <Image src={"/icons/tp_member.png"} alt={""} width={16} height={16} />
            Người bán uy tín
          </div>
        </div>
      </div>

      <Button title={"Đóng"} className={"leading-[22px] font-normal !text-base text-white !px-4 py-[9px] h-fit"} onClick={onClose} />
    </Drawer>
  )
}
