"use client"

import { Input } from "antd"
import { TextAreaProps } from "antd/es/input"
import classNames from "classnames"
import { FC } from "react"

type Props = {
  className?: string
  placeholder?: string
} & TextAreaProps

export const InputTextArea: FC<Props> = ({ className = "", placeholder = "", ...props }) => {
  return <Input.TextArea placeholder={placeholder} className={classNames("border border-neutral_300 rounded shadow-none focus:border-primary text-xs", className)} {...props} />
}
