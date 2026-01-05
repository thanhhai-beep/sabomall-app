import { Drawer } from "antd"
import { drawerStyle } from "@component/Services/style"
import { faClose } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { LACK_OR_MONEY } from "@/public/payment"

export const ModalLackOfMoney = ({ onClose, onDeposit }: { onClose: () => void; onDeposit: () => void }) => {
  return (
    <Drawer rootClassName={drawerStyle} closeIcon={null} open={true} placement={"bottom"}>
      <div className={"text-center relative mb-4"}>
        <div className={"text-[16px] font-semibold text-gray_900 mt-1"}>Thông báo</div>
        <FontAwesomeIcon onClick={() => onClose()} className={"absolute top-[-0px] right-[-5px] text-base text-gray_600"} icon={faClose} />
      </div>
      <div className=" flex flex-col items-center">
        <img src={LACK_OR_MONEY} className="h-[188px] w-[146px] object-contain" />
        <div className={"mb-[32px] text-[12px] text-gray_900 text-center mt-1 "}>
          Số dư không đủ để thực hiện giao dịch. <br />
          Vui lòng nạp tiền để tiếp tục
        </div>
      </div>

      <div
        onClick={() => {
          onClose()
          onDeposit()
        }}
        className={" w-full bg-primary text-[16px] text-white  h-[40px] rounded-[8px] flex justify-center items-center"}
      >
        Nạp tiền ngay
      </div>
    </Drawer>
  )
}
