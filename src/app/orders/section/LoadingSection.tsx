import { Skeleton } from "antd"
import React from "react"

export const LoadingSection = () => {
  return (
    <div className={`bg-white rounded-xl order-card mb-2 p-2 py-3 mt-2 grid gap-3 mx-2`}>
      <div className="header flex justify-between">
        <Skeleton.Button shape="round" block={true} active={true} size="small" className="w-[50vw] h-5" />
        <Skeleton.Button shape="round" active={true} size="small" className="w-[30vw] h-5" />
      </div>
      <div className="flex items-center gap-2">
        <Skeleton.Avatar active={true} shape="square" size={64} style={{ borderRadius: "16px" }} />
        <div className="w-full">
          <Skeleton.Button shape="round" block={true} active={true} size="small" className="w-full mb-[1px] h-5" />
          <Skeleton round={true} paragraph={{ rows: 1, width: ["35%"], style: { margin: 0, borderRadius: "16px" } }} title={false} />
          <div className="mt-[6px] flex items-center justify-between">
            <Skeleton.Button shape="round" active={true} size="small" className="w-[30vw] h-5" />
            <Skeleton.Button shape="round" active={true} size="small" className="h-5" />
          </div>
        </div>
      </div>
      <div className="total-info font-normal text-xs text-gray_600 leading-5">
        <div className="flex justify-between items-center">
          <Skeleton.Button shape="round" active={true} size="small" className="w-[30vw] h-5" />
          <Skeleton.Button shape="round" active={true} size="small" className="w-[30vw] h-5" />
        </div>
        <div className="mt-1">
          <Skeleton.Button shape="round" active={true} size="small" className="w-[50vw] h-5" />
        </div>
      </div>
      <div className="flex justify-between items-center gap-4 w-full ">
        <Skeleton.Button shape="round" active={true} className="flex-1 w-full h-8" />
        <Skeleton.Button shape="round" active={true} className="flex-1 w-full h-8" />
      </div>
    </div>
  )
}
