import { ReactNode } from "react"

interface IProps {
  title: string
  content: string | ReactNode
  className?: string
  classNameContent?: string
}

export const InfoBlock = (props: IProps) => {
  return (
    <div className={`${props?.className}`}>
      <p className={"text-gray_600 text-xs leading-5 m-0"}>{`${props?.title}: `}</p>
      <p className={`text-gray_900 text-xs leading-[22px] m-0 mt-1 font-medium ${props?.classNameContent}`}>{props?.content}</p>
    </div>
  )
}
