import { isArray } from "lodash"
import React from "react"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { TReason } from "@/type/Ticket"

type Props = {
  isOpen: boolean
  reasons: TReason[] | undefined
  handleChangeOpenDrawer: () => void
  handleChangeSelectedReason: (code: TReason) => void
  selectedReason: TReason | undefined
}

export const DrawerReason: React.FC<Props> = ({ isOpen, reasons, handleChangeOpenDrawer, handleChangeSelectedReason, selectedReason }) => {
  return (
    <Drawer
      rootClassName={css`
        .ant-drawer-body {
          padding: 8px 0 8px;
        }
      `}
      className="flex flex-col"
      placement={"bottom"}
      closable={false}
      onClose={handleChangeOpenDrawer}
      open={isOpen}
      key={"bottom"}
    >
      <div className="w-full flex mb-4 px-2">
        <div className="font-semibold text-base mx-auto w-fit">Lý do khiếu nại</div>
        <FontAwesomeIcon onClick={handleChangeOpenDrawer} className="  text-[20px] text-gray_300" icon={faXmark} />
      </div>
      <div className="mt-4">
        <ul className="list-none m-0 p-0">
          {isArray(reasons) &&
            reasons?.map((reason: TReason, index) => (
              <li
                key={reason.code}
                onClick={() => {
                  handleChangeSelectedReason(reason)
                  reason.code !== selectedReason?.code && handleChangeOpenDrawer()
                }}
                className={`text-start text-gray_600 text-sm px-2 py-3 ${selectedReason?.code === reason?.code && "bg-primary bg-opacity-10"} ${
                  reasons.length - 1 !== index && "border-b border-b-neutral_300"
                }`}
              >
                {reason.name}
              </li>
            ))}
        </ul>
      </div>
    </Drawer>
  )
}
