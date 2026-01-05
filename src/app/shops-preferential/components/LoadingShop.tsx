import { Skeleton } from "antd"

export const LoadingShop = () => {
  return (
    <div className="no-underline border border-neutral_300 py-2 flex flex-col items-center text-center rounded-2xl w-full group">
      <Skeleton.Button active className="w-[80px] h-5 mb-2" size="small" />
      <div className="px-7">
        <Skeleton.Button active className="w-[80px] h-[80px]" />
      </div>
    </div>
  )
}
