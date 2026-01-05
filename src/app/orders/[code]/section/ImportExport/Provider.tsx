import React, { useMemo } from "react"
import { useGetIEProviders } from "@/hook/useCategories"

function IEProvider() {
  const IEProvidersQuery = useGetIEProviders()

  const exportAndImportProviders = useMemo(() => {
    const data = IEProvidersQuery.data || []
    return data
  }, [IEProvidersQuery])

  return (
    <section className={"p-2 pb-0 bg-white"}>
      <div className="font-semibold text-sm capitalize">Đơn vị tham gia báo giá</div>
      <div className="w-full flex gap-x-2 overflow-hidden justify-around my-2">
        {exportAndImportProviders.map((item) => (
          <div key={item?.id} className="p-2 flex w-1/4 items-center justify-center rounded-lg border border-neutral_300">
            <img src={item?.imageUrl} alt="" className="object-contain h-[24px] w-full" />
          </div>
        ))}
      </div>
    </section>
  )
}

export default IEProvider
