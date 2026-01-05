"use client"

import { Drawer, Rate, Skeleton } from "antd"
import { get } from "lodash"
import { useRouter } from "next/navigation"
import React, { useEffect, useState } from "react"
import { faCircleInfo, faXmarkLarge } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetSupplier } from "@/app/shop/[id]/hooks"
import { Button } from "@/component/DesignSystem/Basic"
import { useTranslateMutation } from "@/hook/useTranslate"
import { IProductDetail } from "@/type/ProductDetail"

type Props = {
  product: IProductDetail
}

const RenderRateInfoItem = ({ label, value }: { label: string; value: number }) => {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="text-sm text-gray_700">{label}</div>
      <div className="flex items-center justify-end gap-2">
        <Rate className="text-base" value={value} allowHalf disabled />
        <div>
          <span className="text-primary text-sm">{value}</span>
          <span className="text-gray_300 text-xs"> / 5</span>
        </div>
      </div>
    </div>
  )
}

export const ProductRateInfo: React.FC<Props> = ({ product }) => {
  const [visible, setVisible] = useState<boolean>(false)

  const { data, isLoading } = useGetSupplier({ supplierId: product.merchant.id })

  const { mutate: onTranslate, data: dataSupplier, isPending } = useTranslateMutation()

  useEffect(() => {
    if (data?.name) {
      onTranslate({
        data: [
          {
            supplier: data?.name,
            supplierId: product.merchant.id,
          },
        ],
      })
    }
  }, [data?.name, onTranslate, product])

  const { sellerDataInfo } = product

  const router = useRouter()

  return (
    <div className="bg-no-repeat bg-center overflow-hidden bg-cover bg-white p-2 ">
      {isLoading || isPending ? (
        <Skeleton />
      ) : (
        <div className="flex justify-between items-center gap-1.5">
          <div className="bg-white flex items-center gap-2">
            <div>
              <img onClick={() => router.push(`/shop/${product.merchant.id}`)} className="w-12 h-12 object-cover object-right-bottom rounded-[50%]" src={"/avtdefaultshop.png"} alt="" />
            </div>
            <div>
              <div className="font-medium text-xs text-gray_900" onClick={() => router.push(`/shop/${product.merchant.id}`)}>
                {data?.name}
                <div className="text-xs">({dataSupplier?.[0]?.translated ? `${dataSupplier?.[0]?.translated}` : "Người bán từ 1688"})</div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray_700">Đánh giá:</span> <Rate count={1} className="text-base" value={Number(get(sellerDataInfo, "compositeServiceScore", 0))} allowHalf disabled />
                <div>
                  <span className="text-gray_900 text-sm">{Number(get(sellerDataInfo, "compositeServiceScore", 0))}</span>
                </div>
                <FontAwesomeIcon onClick={() => setVisible(true)} icon={faCircleInfo} style={{ color: "#b1b1b1", fontSize: "16px" }} />
              </div>
            </div>
          </div>
          <Button size="small" href={`/shop/${product.merchant.id}`} title="Xem shop" variant="secondary" />
        </div>
      )}

      <Drawer
        height="auto"
        title={
          <div className="flex items-center relative">
            <div className="flex-1 flex items-center">Đánh giá chi tiết về shop</div>
            <div className="absolute ml-3 top-0 right-0 cursor-pointer" onClick={() => setVisible(false)}>
              <FontAwesomeIcon icon={faXmarkLarge} style={{ color: "#7D7E7E" }} size="sm" />
            </div>
          </div>
        }
        footer={null}
        classNames={{ body: "px-4 py-0", header: "border-none p-4 " }}
        className="rounded-t-xl overflow-hidden pb-4"
        placement="bottom"
        closable={false}
        maskClosable={true}
        onClose={() => {
          setVisible(false)
        }}
        open={visible}
      >
        <div className="gap-2 mb-3">
          <RenderRateInfoItem label="Huy hiệu giao dịch:" value={Number(get(sellerDataInfo, "tradeMedalLevel", 0))} />
          <RenderRateInfoItem label="Trải nghiệm giao hàng:" value={Number(get(sellerDataInfo, "logisticsExperienceScore", 0))} />
          <RenderRateInfoItem label="Trải nghiệm đổi trả hàng:" value={Number(get(sellerDataInfo, "disputeComplaintScore", 0))} />
          <RenderRateInfoItem label="Chất lượng sản phẩm:" value={Number(get(sellerDataInfo, "offerExperienceScore", 0))} />
          <RenderRateInfoItem label="Tư vấn khách hàng:" value={Number(get(sellerDataInfo, "consultingExperienceScore", 0))} />
        </div>
        <Button title="Đóng" size="large" variant="primary" className="w-full h-10" onClick={() => setVisible(false)} />
      </Drawer>
    </div>
  )
}
