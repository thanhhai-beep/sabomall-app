import classNames from "classnames"
import React, { FC, MouseEvent, useMemo } from "react"
import { faAngleRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface IBoxCardProps {
  title?: string
  children?: React.ReactNode
  classes?: string
  extra?: {
    label?: string
    visible?: boolean
    children?: React.ReactNode
    onClick?: (e: MouseEvent<HTMLSpanElement, globalThis.MouseEvent>) => void
  }
}

const BoxCard: FC<IBoxCardProps> = ({ title, children, classes, extra }) => {
  const renderExtra = useMemo(
    () =>
      extra?.children ? (
        extra?.children
      ) : (
        <div onClick={(e) => extra?.onClick?.(e)} className={classNames(" no-underline w-[30%]", extra ? "block" : "hidden")}>
          <div className="w-full flex justify-end items-center">
            <span className="m-0 text-[12px] text-gray_600 leading-[16px]">{extra?.label || "Khám phá"}</span>
            <FontAwesomeIcon icon={faAngleRight} className="text-gray_600 text-[14px] h-[14px] w-[14px]" />
          </div>
        </div>
      ),
    [extra]
  )
  return (
    <div className={classNames("p-2 bg-white rounded-xl", classes)}>
      <div className="flex items-center justify-between">
        {title && <div className="font-bold text-base text-gray_900 mb-2 line-clamp-1">{title}</div>}
        {extra?.visible && renderExtra}
      </div>

      {children}
    </div>
  )
}

export default BoxCard
