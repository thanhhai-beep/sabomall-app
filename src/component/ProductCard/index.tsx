"use client"

import { Skeleton } from "antd"
import classNames from "classnames"
import { FC } from "react"

export const ProductCardSkeleton: FC = () => {
  return (
    <div className={classNames("w-full rounded-lg border overflow-hidden border-neutral_200")}>
      <div className="w-full h-[180px] overflow-hidden">
        <div className="w-full h-full bg-neutral_300" />
      </div>
      <div className="p-2">
        <Skeleton paragraph={{ rows: 2 }} active />
      </div>
    </div>
  )
}
