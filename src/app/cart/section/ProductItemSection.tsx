import { SkuItemSection } from "./SkuItemSection"
import { Checkbox } from "antd"
import { map } from "lodash"
import Link from "next/link"
import React, { FC } from "react"
import { faBasketShopping } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { INFO_MARKETPLACE } from "@util/constant"
import { IMerchant, IProduct, ISku } from "@/type/Cart"
import { isJsonString } from "@/util/Common"

type Props = {
  product: IProduct
  onNewQuantity: (productId: string | null, skuId: string, value: number) => void
  deleteSkus: (skuIds: string[]) => void
  onUpdateSelect: ({
    merchantId,
    skuId,
    productId,
    isCheck,
    isAll,
  }: {
    merchantId?: string | undefined
    skuId?: string | undefined
    productId?: string | undefined
    isCheck?: boolean
    quantity?: number
    isAll?: boolean | undefined
  }) => void
  merchant: IMerchant
  merchants: IMerchant[]
  setMerchants: (merchants: IMerchant[]) => void
  marketPlace?: string
}

export const ProductItemSection: FC<Props> = ({ product, onNewQuantity, onUpdateSelect, merchant, merchants, setMerchants }) => {
  const image = product?.images && isJsonString(product?.images) ? JSON.parse(product?.images)?.[0] : ""
  const isCheckAll = product.skus?.length === product.skus.filter((e) => e.checked)?.length

  let totalSkuQuantity = 0
  let totalSkuQuantityChecked = 0

  for (let index = 0; index < product.skus?.length; index++) {
    const sku = product.skus[index]
    if (sku.checked) {
      totalSkuQuantityChecked = sku.quantity + totalSkuQuantityChecked
    }
    totalSkuQuantity = parseInt(sku.quantity.toString()) + totalSkuQuantity
  }

  return (
    <div>
      <div className="flex flex-row">
        <Checkbox
          className=""
          indeterminate={product.skus.filter((e) => e.checked)?.length > 0 && !isCheckAll}
          checked={isCheckAll}
          onClick={() => {
            onUpdateSelect({
              productId: product.id,
              isCheck: product.skus.filter((e) => e.checked)?.length > 0 && !isCheckAll ? false : !isCheckAll,
            })
            const merchantId = merchant?.id
            const productId = product.id
            const isCheck = product.skus.filter((e) => e.checked)?.length > 0 && !isCheckAll ? false : !isCheckAll
            const newMerchants: any = map(merchants, (m) => {
              return {
                ...m,
                ...(merchantId && merchantId === m.id
                  ? {
                      products: map(m.products, (p) => {
                        return {
                          ...p,
                          skus: map(p.skus, (s) => ({
                            ...s,
                            checked: productId && productId === p.id ? isCheck : s.checked,
                          })),
                        }
                      }),
                    }
                  : {
                      products: map(m.products, (p) => {
                        return {
                          ...p,
                          skus: map(p.skus, (s) => ({
                            ...s,
                            checked: false,
                          })),
                        }
                      }),
                    }),
              }
            })
            setMerchants(newMerchants)
          }}
        />
        <div className="flex flex-row">
          <Link prefetch={false} href={INFO_MARKETPLACE[merchant?.marketplace as string]?.linkProduct(product.title, product?.itemId)} className=" flex flex-row no-underline">
            {image == "" ? (
              <div className="w-[40px] h-[40px] rounded ml-2 bg-gray_50 justify-center flex flex-row content-center items-center">
                <FontAwesomeIcon icon={faBasketShopping} className="text-gray_600 pt-[1px] w-4 h-4" />
              </div>
            ) : (
              <img alt={""} src={image} className=" rounded ml-2  w-[40px] h-[40px]" />
            )}
          </Link>
          <Link prefetch={false} href={INFO_MARKETPLACE[merchant?.marketplace as string]?.linkProduct(product.title, product?.itemId)} className=" flex flex-row no-underline">
            <div className="text-xs text-gray_900 ml-2 mt-[1px] ">{product?.title}</div>
          </Link>
        </div>
      </div>
      <div>
        {product?.skus?.map((item: ISku, index: React.Key | null | undefined) => {
          return (
            <div key={index + "sku-product-cart"}>
              <SkuItemSection
                product={product}
                sku={item}
                onNewQuantity={(id, value) => onNewQuantity(product.id, id, value)}
                minOrderQuantity={product.minOrderQuantity}
                errorMinQuantity={totalSkuQuantityChecked > 0 && product.minOrderQuantity > totalSkuQuantityChecked}
                merchant={merchant}
                merchants={merchants}
                setMerchants={setMerchants}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
