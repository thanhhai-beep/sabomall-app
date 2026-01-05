import { Skeleton } from "antd"
import { range } from "lodash"

export const LoadingOrderTracking = () => (
  <div className="">
    <div className="bg-white mt-10">
      <div className="flex flex-col gap-1 justify-start items-start p-2">
        <Skeleton.Button className="h-5 w-4/5 rounded mb-2" />
        <Skeleton.Button className="h-5 w-1/2 rounded" />
      </div>
    </div>
    <div className="p-2 flex flex-col gap-2">
      <p className={"text-[#1A1A1A] text-[14px] font-[590] leading-5 m-0"}>Danh sách kiện</p>
      {range(8).map((i) => (
        <div key={i} className="flex flex-col gap-2 p-2 bg-white mt-2">
          <Skeleton.Button className="w-44 h-5 rounded" />
          <Skeleton.Button className="w-9 h-4 rounded" />
        </div>
      ))}
    </div>
  </div>
)
