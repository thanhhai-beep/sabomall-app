"use client"

import { useGetProductDetail, useGetProductsByShop } from "../hooks"
import { Rate, Skeleton } from "antd"
import { get, isNil } from "lodash"
import { useParams, usePathname, useRouter } from "next/navigation"
import { FC, useEffect, useState } from "react"
import { faCircleInfo } from "@fortawesome/pro-light-svg-icons"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useTranslateMutation } from "@/hook/useTranslate"
import { TSupplier } from "@/type/Search"

const RatingItem = ({ label, value }: { label: string; value: number }) => (
  <div className="flex justify-between">
    <span className="text-gray_700">{label}:</span>
    <div className="font-medium ">
      <Rate value={value} className="text-xs" />
      <span className="ml-2 text-xs text-primary">{Number(value).toFixed(1)}</span>
    </div>
  </div>
)

type Props = {
  supplier: TSupplier
}

export const SectionShopInfo: FC<Props> = ({ supplier }) => {
  const params = useParams<{ id: string }>()
  const [openDrawerShowRate, setOpenDrawerShowRate] = useState(false)

  const router = useRouter()
  const pathname = usePathname()

  const { data: dataPro, isLoading: isLoadingProducts } = useGetProductsByShop({
    supplierId: params?.id,
    sort: "monthSold:desc",
    isFromTheSameSupplier: true,
  })

  const dataProNew: any = dataPro

  const { data: dataProduct, isLoading: isLoadingProductDetail } = useGetProductDetail({
    oid: dataProNew?.pages?.[0]?.data?.[0]?.oid,
  })

  const sellerDataInfo: any = dataProduct?.sellerDataInfo

  const { mutate: onTranslate, data: dataSupplier, isPending } = useTranslateMutation()

  useEffect(() => {
    if (supplier?.name) {
      onTranslate({
        data: [
          {
            supplier: supplier?.name,
            supplierId: params.id,
          },
        ],
      })
    }
  }, [supplier?.name, onTranslate, params])

  return (
    <div className="xl:flex justify-between p-2 items-start gap-6">
      <div className="flex items-center gap-2 md:gap-3">
        <img onClick={() => router.push(pathname)} className="w-12 h-12 md:h-16 md:w-16 md:mx-10 md:my-3 object-cover object-right-bottom rounded-[50%]" src={"/avtdefaultshop.png"} alt="" />
        <div>
          {isLoadingProducts || isLoadingProductDetail || isPending ? (
            <Skeleton.Input active size="small" className="!h-4 !w-36" />
          ) : (
            <div onClick={() => router.push(pathname)}>
              <span className="m-0 font-medium md:text-base">{supplier?.name}</span>
              <span className="font-medium block text-xs md:text-base">({dataSupplier?.[0]?.translated ? `${dataSupplier?.[0]?.translated}` : "Người bán từ 1688"})</span>
            </div>
          )}
          {isLoadingProducts || isLoadingProductDetail ? (
            <Skeleton.Input active size="small" className="block !h-4 mt-1" />
          ) : (
            <div className="flex items-center gap-1">
              <span className="text-xs md:text-base text-gray_700">Đánh giá chung về Shop:</span>
              <Rate count={1} className="text-base " defaultValue={1} value={sellerDataInfo?.compositeServiceScore as number} />
              <span className="font-medium text-base text-primary">{Number(sellerDataInfo?.compositeServiceScore as number).toFixed(1)}</span>
              <div>
                <span className="text-gray_900 text-sm"></span>
              </div>
              <FontAwesomeIcon icon={faCircleInfo} className="text-gray_300 md:hidden" onClick={() => setOpenDrawerShowRate(true)} />
            </div>
          )}
          {!isNil(supplier?.supplierRepresentative) && (
            <div>
              <span className="text-xs text-gray_700 mr-2">Tinh chọn bởi:</span>
              <span
                className="text-xs text-gray_900 font-medium"
                onClick={() => {
                  window.open(supplier.supplierRepresentative?.detailUrl, "_blank")
                }}
              >
                {supplier.supplierRepresentative.name}
              </span>
            </div>
          )}
          {/* <div className="mt-1">
          <Tag className="rounded text-[#470CDC]" color="#E3D8FF"
            icon={<FontAwesomeIcon icon={faGem} className={"mr-1"} />}>
            Siêu nhà máy
          </Tag>
        </div> */}
        </div>
      </div>
      <div className="md:flex hidden py-4">
        <div className="flex-1 flex flex-col gap-2.5 md:px-5 md:pl-10 lg:px-10 md:min-w-[360px] lg:min-w-[400px]">
          <RatingItem label="Huy hiệu giao dịch" value={Number(get(sellerDataInfo, "tradeMedalLevel", 0))} />
          <RatingItem label="Trải nghiệm giao hàng" value={Number(get(sellerDataInfo, "logisticsExperienceScore", 0))} />
          <RatingItem label="Trải nghiệm đổi trả hàng" value={Number(get(sellerDataInfo, "disputeComplaintScore", 0))} />
        </div>
        <div className="flex-1 flex flex-col gap-2.5 md:px-5 md:pr-10 lg:px-10 md:min-w-[360px] lg:min-w-[400px]">
          <RatingItem label="Chất lượng sản phẩm" value={Number(get(sellerDataInfo, "offerExperienceScore", 0))} />
          <RatingItem label="Tư vấn khách hàng" value={Number(get(sellerDataInfo, "consultingExperienceScore", 0))} />
        </div>
      </div>
      <Drawer className="flex flex-col" placement={"bottom"} closable={false} onClose={() => setOpenDrawerShowRate(false)} open={openDrawerShowRate} key={"bottom"}>
        <div className="w-full flex mb-4 justify-between">
          <div className="font-semibold text-base">Đánh giá chung về shop</div>
          <FontAwesomeIcon onClick={() => setOpenDrawerShowRate(false)} className="text-[20px] text-gray_300" icon={faXmark} />
        </div>
        <div className="gap-2">
          <RatingItem label="Huy hiệu giao dịch" value={Number(get(sellerDataInfo, "tradeMedalLevel", 0))} />
          <RatingItem label="Trải nghiệm giao hàng" value={Number(get(sellerDataInfo, "logisticsExperienceScore", 0))} />
          <RatingItem label="Trải nghiệm đổi trả hàng" value={Number(get(sellerDataInfo, "disputeComplaintScore", 0))} />
          <RatingItem label="Chất lượng sản phẩm" value={Number(get(sellerDataInfo, "offerExperienceScore", 0))} />
          <RatingItem label="Tư vấn khách hàng" value={Number(get(sellerDataInfo, "consultingExperienceScore", 0))} />
        </div>
        <Button title="Đóng" onClick={() => setOpenDrawerShowRate(false)} size="large" className="p-2 w-full mt-4 text-sm bg-orange_800 text-white border-none rounded-lg h-auto" />
      </Drawer>
    </div>
  )
}
