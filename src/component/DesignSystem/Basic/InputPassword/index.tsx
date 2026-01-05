"use client"

import { Input, InputProps } from "antd"
import classNames from "classnames"
import { FC, useState } from "react"
import styled from "styled-components"

type Props = {
  className?: string
  placeholder?: string
} & InputProps

const InputPasswordBase: FC<Props> = ({ className = "", placeholder = "", ...props }) => {
  const [focus, setFocus] = useState(false)
  return <Input.Password placeholder={placeholder} className={classNames("border rounded shadow-none h-10", focus ? "border-primary" : "border-[#EBEBEB] hover:border-gray_600", className)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} {...props} />
}

export const InputPassword = styled(InputPasswordBase)`
  height: 36px !important;
  padding: 8px !important;
  font-size: 12px !important;
  line-height: 20px !important;
  word-wrap: break-word;
`
