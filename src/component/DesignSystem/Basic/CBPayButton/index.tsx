import { Button, ButtonProps } from "antd"
import { FC, ReactNode } from "react"

type Props = ButtonProps & { children: ReactNode }

export const CBPayButton: FC<Props> = ({ children, ...props }) => {
  return (
    <Button type="primary" className={"rounded-full px-6 bg-primary2 hover:bg-yellow_800 focus:bg-yellow_800 text-gray_900 disabled:bg-neutral_300 disabled:text-gray_300 disabled:border-gray_200"} {...props}>
      {children}
    </Button>
  )
}
