import React from "react"

interface IProps {
  leftIcon?: any
  rightIcon?: any
  title: string
  className?: string
}

export const TitlePage: React.FC<IProps> = ({ leftIcon, rightIcon, title, className }) => {
  const numberBreakUI = 35

  return (
    <div className={`h-10 bg-[#f6f6f6] w-full fixed top-0 !z-[1000] ${className}`}>
      <div className={"h-10 flex justify-between items-center p-2"}>
        <div className={"w-6 h-6 flex justify-center items-center"}>{leftIcon}</div>
        <p className={"text-[#1A1A1A] text-base leading-4 font-[590]"}>{title?.length < numberBreakUI ? title : `${title.slice(0, numberBreakUI)}...`}</p>
        <div className={"w-6 h-6 flex justify-center items-center"}>{rightIcon}</div>
      </div>
    </div>
  )
}
