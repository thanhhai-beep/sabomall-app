import { Button, ButtonProps } from "antd"
import classNames from "classnames"
import { FC } from "react"

export const PrimaryButton: FC<ButtonProps> = ({ className, children, ...props }) => {
  return (
    <Button className={classNames("w-full bg-primary text-sm text-white text-center h-10 rounded-[8px]", className)} {...props}>
      {children}
    </Button>
  )
}
