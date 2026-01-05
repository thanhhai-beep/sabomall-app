"use client"

import { Select as SelectAntD, SelectProps } from "antd"
import classNames from "classnames"
import { FC } from "react"
import { css } from "@emotion/css"
import { faChevronDown } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type Props = {
  className?: string
} & SelectProps

const selectClassname = css({
  ".ant-select-selector": {
    boxShadow: "none !important",
    borderRadius: "4px !important",
    border: "1px solid #EBEBEB !important",
    height: "36px !important",
    fontSize: "12px !important",
    lineHeight: "20px !important",
  },
})
const selectClassHover = css({
  ".ant-select-selector": {
    ":hover": {
      border: "1px solid #F9471B !important",
    },
  },
})
export const Select: FC<Props> = ({ className = "", ...props }) => {
  return (
    <SelectAntD
      suffixIcon={<FontAwesomeIcon icon={faChevronDown} className="text-[10px]" />}
      className={classNames(className, "h-10 rounded shadow-none hover:border-[#EBEBEB] focus:border-primary", selectClassname, !props.disabled && selectClassHover)}
      filterOption={(input, option) => ((option?.[props.fieldNames?.label ?? "label"] as string) || "").toLowerCase().includes(input.toLowerCase())}
      {...props}
    />
  )
}
