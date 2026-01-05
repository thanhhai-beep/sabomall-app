import React from "react"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"

type Props = {
  isOpen: boolean
  handleChangeOpenDrawer: () => void
}

export const DrawerNotification: React.FC<Props> = ({ handleChangeOpenDrawer, isOpen }) => {
  return (
    <Drawer className="flex flex-col" placement={"bottom"} closable={false} onClose={handleChangeOpenDrawer} open={isOpen} key={"bottom"}>
      <div className="w-full flex mb-4 px-2">
        <div className="font-semibold text-base mx-auto w-fit">Ảnh</div>
        <FontAwesomeIcon onClick={handleChangeOpenDrawer} className="text-[20px] text-gray_300" icon={faXmark} />
      </div>
      <div>
        <img src={"/image_upload.svg"} alt="" />
        <div className="text-start mt-3">
          <div className="text-xs text-gray_600 mb-1">File Ảnh có dung lượng không quá 10MB</div>
          <div className="text-xs text-gray_600">Tối đa 10 ảnh tải lên</div>
        </div>
        <Button onClick={handleChangeOpenDrawer} title="Xác nhận" className={`h-10 text-base leading-5 font-normal !shadow-none mt-8`} block type="primary" size="large" />
      </div>
    </Drawer>
  )
}
