import { Checkbox, Drawer } from "antd"
import classNames from "classnames"
import { useEffect, useState } from "react"
import { drawerStyle } from "@component/Services/style"
import { faClose } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { getCookie, setCookie } from "@util/Cookie"

export const ModalConfirmOrder = ({ onClose, onSubmit }: { onClose: () => void; onSubmit: () => void }) => {
  const [check1, setCheck1] = useState(false)
  const [check2, setCheck2] = useState(false)
  const checkHistory = async () => {
    const check = await getCookie("checkedConfirmCreateOrder")
    if (check) {
      setCheck1(true)
      setCheck2(true)
    }
    console.log("check", check)
  }
  useEffect(() => {
    checkHistory()
  }, [])
  return (
    <Drawer rootClassName={drawerStyle} closeIcon={null} open={true} placement={"bottom"} height={260}>
      <div className={"text-center relative mb-4"}>
        <div className={"text-[16px] font-semibold text-gray_900 mt-1"}>Xác nhận thanh toán</div>
        <FontAwesomeIcon onClick={() => onClose()} className={"absolute top-[-0px] right-[-5px] text-base text-gray_600"} icon={faClose} />
      </div>
      <div className=" flex flex-row items-start gap-2" onClick={() => setCheck1(!check1)}>
        <Checkbox checked={check1} />
        <div className="text-xs text-gray_900">Tôi đồng ý đơn hàng được uỷ thác và vận chuyển thông qua 1688.global</div>
      </div>
      <div className=" flex flex-row items-start gap-2 mt-2" onClick={() => setCheck2(!check2)}>
        <Checkbox checked={check2} />
        <div className="text-xs text-gray_900">Tôi đồng ý với điều khoản dịch vụ của 1688.global và SaboMall.com</div>
      </div>

      <div
        onClick={() => {
          if (check1 && check2) {
            onClose()
            onSubmit()
            setCookie("checkedConfirmCreateOrder", "checkedConfirmCreateOrder")
          }
        }}
        className={classNames("mt-4 w-full bg-primary text-[16px] text-white text-center h-[40px] leading-[40px] rounded-[8px]", (!check1 || !check2) && "opacity-50")}
      >
        Tôi đã hiểu
      </div>
    </Drawer>
  )
}
