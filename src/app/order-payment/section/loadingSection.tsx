import { Skeleton } from "antd"
import React from "react"

export const LoadingSection = () => {
  return (
    <>
      <div className={`bg-white rounded-xl order-card mb-2 p-2 py-3 mt-12 grid gap-3 mx-2`}>
        <div className="total-info font-normal text-xs text-gray_600 leading-5">
          <div className="flex justify-between items-center gap-4">
            <Skeleton />
            <Skeleton />
          </div>
          <div className="text-sm text-gray_900">
            <Skeleton />
          </div>
        </div>
        <div className="total-info font-normal text-xs text-gray_600 leading-5">
          <div className="flex justify-between items-center gap-4">
            <Skeleton />
            <Skeleton />
          </div>
          <div className="text-sm text-gray_900">
            <Skeleton />
          </div>
        </div>
        <div className="footer flex items-center justify-between gap-4 my-3">
          <Skeleton />
          <Skeleton />
        </div>
      </div>
    </>
  )
}
