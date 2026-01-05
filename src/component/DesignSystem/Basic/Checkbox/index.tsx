import { Checkbox, CheckboxProps } from "antd"
import classNames from "classnames"
import React from "react"

type Props = {
  type?: "default" | "round"
} & CheckboxProps

export const CheckboxAntd: React.FC<Props> = ({ type = "default", className, ...props }) => {
  return (
    <Checkbox
      className={classNames(
        type === "round" &&
          "[&.ant-checkbox-wrapper>.ant-checkbox-checked>.ant-checkbox-inner]:rounded-[50%] [&.ant-checkbox-wrapper>.ant-checkbox>.ant-checkbox-inner]:rounded-[50%] [&.ant-checkbox-wrapper>.antd-checkbox>.ant-checkbox-inner]:rounded-[50%]",
        className ? className : ""
      )}
      {...props}
    />
  )
}
