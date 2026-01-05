"use client"

import { Radio } from "antd"
import classNames from "classnames"
import { LOGO_SABOMALL_SHORT } from "public"
import { faCircleExclamation } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface IVoucherProps {
  active?: boolean
  disabled?: boolean
  onClick?: (code: string) => void
  title?: string
  description?: string
  code?: string
  remainingDate?: string
  validTo?: string
}

export const Voucher: React.FC<IVoucherProps> = ({ title, description, disabled, active, onClick, code, validTo }) => {
  return (
    <div className={classNames("bg-white rounded-xl h-[100px] flex mb-2 last-of-type:mb-0")} onClick={() => !disabled && onClick?.(code || "")}>
      <div className={classNames("p-2 flex items-center justify-center", disabled && "opacity-40")}>
        <div className="p-4 bg-gray_50 rounded">
          <img src={LOGO_SABOMALL_SHORT} alt="" />
        </div>
      </div>
      <div
        className={classNames(
          "h-full border-l border-dashed border-l-gray_50 mx-1 relative before:absolute before:w-[10px] before:h-[10px] before:top-0 before:left-0 before:bg-gray_50 before:rounded-full before:-translate-x-1/2 before:-translate-y-1/2 after:absolute after:w-[10px] after:h-[10px] after:bottom-0 after:left-0 after:bg-gray_50 after:rounded-full after:-translate-x-1/2 after:translate-y-1/2",
          disabled && "opacity-40"
        )}
      />
      <div className="pl-1 pr-2 flex-1 flex flex-col justify-between py-2">
        <div className={classNames(disabled && "opacity-40")}>
          {title && <div className={classNames("font-medium text-sm line-clamp-1 text-gray_900")}>{title}</div>}
          <div className={classNames("font-medium text-sm line-clamp-1 text-gray_900")}>{title ? `(${code})` : `Mã: ${code}`}</div>
          <div className="text-xs line-clamp-2 text-gray_900 mt-1">{description}</div>
        </div>

        <div className="flex items-baseline justify-between">
          <span className={classNames("text-gray_600 text-[10px]", disabled && "opacity-40")}>{validTo && !disabled && `HSD: ${validTo}`}</span>
          {disabled && (
            <div className="flex items-center text-red_800 text-[10px] mt-1">
              <FontAwesomeIcon icon={faCircleExclamation} className="mr-1" />
              <span>Voucher đã hết lượt sử dụng</span>
            </div>
          )}
        </div>
      </div>
      <Radio checked={active} disabled={disabled} className={classNames(disabled && "opacity-40")} />
    </div>
  )
}
