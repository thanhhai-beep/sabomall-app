import { HOT_PRODUCT_PAGE_SIZE } from "./constant"
import { Skeleton } from "antd"
import classNames from "classnames"

export const ProductListSkeleton = ({ columns = 3, colSpans = [] }: { columns: number; colSpans: string[] }) => {
  return (
    <div className={"grid gap-3"}>
      {new Array(HOT_PRODUCT_PAGE_SIZE).fill(null).map((_, index) => (
        <div
          className={classNames("grid grid-cols-10 gap-4 items-center", {
            "grid-cols-12": columns === 4,
          })}
          key={index}
        >
          <div className={classNames("w-full flex gap-2 items-center", colSpans[0] || "col-span-6")}>
            <Skeleton.Avatar size={50} shape="square" className="[&>.ant-skeleton-avatar]:rounded" active />
            <Skeleton.Button className="w-full h-6" active />
          </div>

          <Skeleton.Button className="col-span-2 w-full h-6" active />
          <Skeleton.Button className={classNames("w-full h-6", colSpans[3] || "col-span-2")} active />
          {columns > 3 && <Skeleton.Button className="col-span-3 w-full h-6" active />}
        </div>
      ))}
    </div>
  )
}
