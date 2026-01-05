import { Skeleton } from "antd"
import { range } from "lodash"

export const LoadingOrderTracking = () => (
  <div>
    <div className="bg-white mt-2">
      <div className="flex gap-3 justify-start items-start p-2">
        <Skeleton.Button className="w-16 h-16 rounded" />
        <div className="flex flex-col gap-2">
          <Skeleton.Button className="h-4 w-32 rounded" />

          <Skeleton.Button className="h-4 w-16 rounded " />

          <Skeleton.Button className="h-4 w-20 rounded" />
        </div>
      </div>
    </div>

    <div className="flex flex-col gap-y-2 p-2 bg-white mt-2">
      <span className={"m-0 text-[16px] text-gray_900 leading-[24px] font-[590] mb-3"}>Danh sách mã vận đơn</span>
      {range(13).map((i) => (
        <div key={i} className={`${13 - 1 !== i && "border-b-[0.5px] border-solid border-[#EBEBEB] pb-2"}`}>
          <Skeleton.Button className="w-60 h-5 rounded" />
          <Skeleton.Button className="w-3 h-5 rounded float-right" />
        </div>
      ))}
    </div>
  </div>
)
