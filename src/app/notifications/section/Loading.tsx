import { Skeleton } from "antd"
import { map, times } from "lodash"

export const LoadingNotification = () => {
  return (
    <>
      {map(times(8), (index) => (
        <div key={index} className="flex gap-3 items-start py-2 px-2 rounded-lg cursor-pointer w-full bg-white mb-2">
          <Skeleton.Avatar active size="large" />
          <div className="flex-1 flex flex-col gap-1.5">
            <Skeleton.Input active className="w-full h-3.5 rounded-xl" />
            <Skeleton.Input active className="w-4/5 h-3.5 rounded-xl" />
            <Skeleton.Input active className="w-1/3 h-3.5 rounded-xl" />
          </div>
        </div>
      ))}
    </>
  )
}
