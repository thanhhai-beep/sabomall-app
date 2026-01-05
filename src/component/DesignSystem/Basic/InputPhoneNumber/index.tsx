"use client"

import { Input, InputProps, Select, Space } from "antd"
import classNames from "classnames"
import { omit } from "lodash"
import { FC, useMemo, useState } from "react"
import styled from "styled-components"
import { faChevronDown } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type Props = {
  error?: boolean
  valuePrefix?: string
  selectClassName?: string
  parentClassName?: string
  inputClassName?: string
} & InputProps

export const InputPhoneNumberBase: FC<Props> = ({ error, ...props }) => {
  const [focus, setFocus] = useState(false)
  const isFocus = useMemo(() => error || focus, [error, focus])
  const options = [
    {
      value: "+84",
      label: (
        <div className="flex items-center gap-1">
          <img src={"/cart/icon_vn.svg"} className={"object-cover h-5 w-6 rounded-sm"} alt={"vn_flag"} />
          <span> +84</span>
        </div>
      ),
    },
    {
      value: "+86",
      label: (
        <div className="flex items-center gap-1">
          <img src={"/cart/icon_cn.svg"} className={"object-cover h-5 w-6 rounded-sm"} alt={"china_flag"} />
          <span> +86</span>
        </div>
      ),
    },
  ]

  return (
    <Space.Compact className={classNames("w-full group", isFocus && "focused", props?.parentClassName, props?.className)}>
      <Select
        className={classNames("!w-[100px] h-10 z-0", "select-country", props?.selectClassName)}
        onDropdownVisibleChange={(open) => setFocus(open)}
        value={props?.valuePrefix ? props?.valuePrefix : "+84"}
        disabled
        options={options}
        suffixIcon={<FontAwesomeIcon icon={faChevronDown} className={"text-[#7D7E7E]"} />}
      />
      <Input
        {...omit(props, ["parentClassName", "selectClassName", "inputClassName"])}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        className={classNames(
          `rounded border rounded-tl-none rounded-bl-none bg-white focus:border-primary ${!isFocus ? "border-[#EBEBEB] group-hover:border-gray_500" : "!border-primary"}  shadow-none`,
          "123",
          props?.inputClassName
        )}
      />
    </Space.Compact>
  )
}

export const InputPhoneNumber = styled(InputPhoneNumberBase)`
    margin-bottom: 0 !important;
    &.focused {
        .ant-select-selector {
            border: 1px solid #F9471B !important;
        },
    }
    
    .select-country {
        height: 36px !important;
        .ant-select-selector {
          width: 100px !important;
          background: #fff !important;
          border-color: #EBEBEB;
          border-radius: 4px !important;
          border-top-right-radius: 0 !important;
          border-bottom-right-radius: 0 !important;
          box-shadow: none !important;
          padding: 8px !important;
      }
      .ant-select-selection-item {
        span {
          color: #1A1A1A !important;
          font-size: 12px;
          line-height: 20px;
          font-weight: 400;
        }
      }
    }
    
    .ant-input {
        height: 36px !important;
        padding: 8px !important;
        font-size: 12px !important;
        line-height: 20px !important;
        word-wrap: break-word;
    }
`
