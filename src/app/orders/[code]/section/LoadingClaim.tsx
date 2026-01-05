import { Divider, Skeleton } from "antd"
import React from "react"

export const LoadingClaim: React.FC = () => {
  return (
    <div className="grid gap-y-2 p-2">
      {Array.from({ length: 4 }).map((item, index) => (
        <div key={index} className="bg-white rounded-lg py-3 px-2">
          <div className="flex justify-between w-full">
            <Skeleton.Button className="w-[169px] h-[18px] rounded-lg" />
            <Skeleton.Button className="h-[18px] rounded-lg" />
          </div>
          <Skeleton.Button className="w-[96px] h-[16px] mt-1 rounded-lg" />
          <Divider className="m-0 mt-1" />
          <div className="flex justify-between mt-1">
            <Skeleton.Button className="w-[96px] h-[18px] mt-1 rounded-lg" />
            <Skeleton.Button className="w-[96px] h-[18px] mt-1 rounded-lg" />
          </div>
          <div className="flex justify-between mt-1">
            <Skeleton.Button className="w-[96px] h-[18px] mt-1 rounded-lg" />
            <Skeleton.Button className="w-[96px] h-[18px] mt-1 rounded-lg" />
          </div>
          <div className="flex justify-between mt-1">
            <Skeleton.Button className="w-[96px] h-[18px] mt-1 rounded-lg" />
            <Skeleton.Button className="w-[96px] h-[18px] mt-1 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  )
}
