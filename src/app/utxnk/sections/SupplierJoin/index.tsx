import React from "react"
import { useGetSupplierJoin } from "@/hook/useUtxnk"
import { ISupplier } from "@/type/Utxnk"

export const SupplierJoin: React.FC = () => {
  const { data } = useGetSupplierJoin()

  return (
    <div className="mt-2 p-2 bg-white grid gap-y-2 relative">
      <div className="text-sm font-semibold text-gray_900">Đơn vị tham gia báo giá</div>
      <div className="w-full flex gap-x-2 overflow-hidden justify-around">
        {data?.data?.map((supplier: ISupplier) => (
          <div key={supplier?.id} className="p-2 flex w-1/4 items-center justify-center rounded-lg border border-neutral_300">
            <img src={supplier?.imageUrl} alt="" className="object-contain h-[24px] w-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
