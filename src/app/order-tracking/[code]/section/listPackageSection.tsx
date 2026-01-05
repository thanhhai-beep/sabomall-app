import { find } from "lodash"
import { PackageBlock } from "@app/order-tracking/[code]/section/block/packageBlock"

interface IProps {
  code: any
  dataOrderTracking: any[]
}

export const ListPackageSection = (props: IProps) => {
  const packages = find(props?.dataOrderTracking, { code: props?.code })?.packages || []

  return (
    <div className={"p-2 flex flex-col gap-2"}>
      <p className={"text-[#1A1A1A] text-[14px] font-[590] leading-5 m-0"}>Danh sách kiện</p>

      {packages?.map((iPackage: any, i: number) => <PackageBlock key={i} package={iPackage} />)}
    </div>
  )
}
