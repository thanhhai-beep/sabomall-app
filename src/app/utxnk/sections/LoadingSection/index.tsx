import { Skeleton } from "antd"
import React from "react"

export const LoadingSectionUtxnk: React.FC = () => {
  return (
    <div className="relative mt-[48px] grid gap-y-2 overflow-x-hidden">
      <div className="p-2 bg-white grid gap-y-2">
        <Skeleton.Button active className="w-[71px] h-5 rounded-xl" />
        <Skeleton.Button active className="w-[64px] h-5 rounded-xl" />
        <Skeleton.Button active className="w-[282px] h-5 rounded-xl" />
        <Skeleton.Button active className="w-[59px] h-4 rounded-xl" />
      </div>
      <div className="p-2 bg-white">
        <Skeleton.Button active className="w-[59px] h-5 rounded-xl" />
        <div className="mt-2 mb-4 grid gap-y-4">
          {Array.from({ length: 3 })?.map((item, index) => (
            <div key={index} className="grid grid-cols-4 items-start">
              <div className="col-span-1">
                <Skeleton.Button active className="w-[64px] h-[64px] rounded-xl" />
              </div>
              <div className="col-span-3 grid gap-y-2">
                <Skeleton.Button active className="w-[247px] h-5 rounded-xl" />
                <Skeleton.Button active className="w-[247px] h-5 rounded-xl" />
                <Skeleton.Button active className="w-[247px] h-5 rounded-xl" />
                <Skeleton.Button active className="w-[68px] h-4 rounded-xl" />
                <div className="grid grid-cols-4 w-full">
                  <Skeleton.Button active className="w-[160px] h-5 rounded-xl col-span-3" />
                  <Skeleton.Button active className="w-[48px] h-5 rounded-xl col-span-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-dashed border-neutral_300 grid grid-cols-4">
          <div className="col-span-3 col-start-2 grid grid-cols-2 gap-x-2">
            <div className="col-span-1">
              <Skeleton.Button active className="w-full h-5 rounded-xl" />
            </div>
            <div className="col-span-1">
              <Skeleton.Button active className="w-full h-5 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
      <div className="p-2 bg-white grid gap-y-2">
        <Skeleton.Button active className="w-[151px] h-5 rounded-xl" />
        <div className="flex overflow-auto no-scrollbar gap-x-2">{Array.from({ length: 4 })?.map((item, index) => <Skeleton.Button key={index} active className="w-[100px] h-10 rounded-lg" />)}</div>
      </div>
      <div className="p-2 bg-white">
        <div>
          <Skeleton.Button active className="w-[147px] h-5 rounded-xl" />
        </div>
        <div className="mt-2">
          <Skeleton.Button active className="w-[91px] h-5 rounded-xl" />
        </div>
        <div className="mt-2 mb-4 grid gap-y-4">
          {Array.from({ length: 3 })?.map((item, index) => (
            <div key={index} className="grid grid-cols-4 items-start">
              <div className="col-span-1">
                <Skeleton.Button active className="w-[64px] h-[64px] rounded-xl" />
              </div>
              <div className="col-span-3 grid gap-y-2">
                <Skeleton.Button active className="w-[247px] h-5 rounded-xl" />
                <Skeleton.Button active className="w-[247px] h-5 rounded-xl" />
                <Skeleton.Button active className="w-[247px] h-5 rounded-xl" />
                <div className="grid grid-cols-4 w-full">
                  <Skeleton.Button active className="w-[160px] h-5 rounded-xl col-span-3" />
                  <Skeleton.Button active className="w-[48px] h-5 rounded-xl col-span-1" />
                </div>
                <div className="flex justify-end">
                  <Skeleton.Button active className="w-[145px] h-8 rounded-xl col-span-3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
