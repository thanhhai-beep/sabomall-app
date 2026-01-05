"use client"

import { Button as ButtonAntD, ButtonProps } from "antd"
import classNames from "classnames"
import { FC, MouseEvent } from "react"

type Props = {
  icon?: React.ReactNode
  iconPlacement?: "left" | "right"
  title?: string
  disabled?: boolean
  size?: "small" | "middle" | "large" | "xl"
  /**
   * highlight: loại nút có nền màu vàng
   */
  variant?: "primary" | "secondary" | "tertiary" | "primary2" | "text" | "delete" | "rebuy" | "cancel"
  className?: string
  onClick?: (e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>) => void
  classNameTitle?: string
} & Omit<ButtonProps, "size">

export const Button: FC<Props> = ({ icon, iconPlacement = "left", title, disabled = false, size = "middle", variant = "primary", className, classNameTitle = "capitalize", onClick, ...props }) => {
  return (
    <ButtonAntD
      className={classNames(
        "flex items-center justify-center gap-[10px] rounded-lg px-6 text-sm duration-150",
        size === "small" && "h-7",
        size === "middle" && "h-[30px]",
        size === "large" && "h-10",
        size === "xl" && "h-[44px]",
        !disabled && variant === "primary" && "bg-primary text-white border border-primary hover:bg-orange_700 focus:bg-orange_900",
        !disabled && variant === "secondary" && "bg-white text-primary border border-primary hover:bg-primary hover:bg-opacity-10 focus:bg-primary focus:bg-opacity-[24%]",
        !disabled && variant === "tertiary" && "bg-white text-gray_600 border border-neutral_400 hover:bg-neutral_100 focus:bg-neutral_300",
        !disabled && variant === "delete" && "bg-[#F6F6F6] text-primary border border-[#F6F6F6] ",
        !disabled && variant === "rebuy" && "text-base font-normal w-full border-none bg-orange_300 text-primary hover:bg-orange_400 active:bg-orange_40 focus:bg-orange_400",
        // disabled && "bg-neutral_300 text-gray_300 border border-neutral_400 cursor-not-allowed",
        disabled && "!bg-wax-flower-300 !text-white border !border-wax-flower-300 cursor-not-allowed",
        !disabled && variant === "primary2" && "bg-primary2 hover:bg-yellow_800 focus:bg-yellow_800 border-0 text-gray_900",
        !disabled && variant === "text" && "bg-[#FFE3DA] text-primary border border-[#FFF8F6] hover:bg-neutral_100 focus:bg-neutral_300",
        !disabled && variant === "cancel" && "bg-gray_50 text-gray_900 border border-gray_50 hover:bg-opacity-10 focus:bg-opacity-10",
        className
      )}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {iconPlacement === "left" && icon}
      {title && <span className={classNameTitle}>{title}</span>}
      {iconPlacement === "right" && icon}
    </ButtonAntD>
  )
}
