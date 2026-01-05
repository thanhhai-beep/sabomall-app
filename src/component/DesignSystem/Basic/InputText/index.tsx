"use client"

import { Input, InputProps } from "antd"
import classNames from "classnames"
import { FC } from "react"
import styled from "styled-components"

export interface InputTextProps extends InputProps {
  className?: string
  placeholder?: string
}

const InputTextBase: FC<InputTextProps> = ({ className = "", placeholder = "", ...props }) => {
  return <Input placeholder={placeholder} className={classNames("border border-[#EBEBEB] h-10 rounded shadow-none hover:border-[#EBEBEB] focus:border-primary", className)} {...props} />
}

export const InputText = styled(InputTextBase)`
  height: 36px !important;
  padding: 8px !important;
  font-size: 12px !important;
  line-height: 20px !important;
  word-wrap: break-word;
`
