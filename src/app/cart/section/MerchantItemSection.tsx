"use client"

import { ProductItemSection } from "./ProductItemSection"
import { Checkbox, Divider } from "antd"
import classNames from "classnames"
import { concat, every, filter, isEmpty, map, sumBy, uniq } from "lodash"
import { useRouter } from "next/navigation"
import { FC } from "react"
import { styled } from "styled-components"
import { faChevronRight, faTrash } from "@fortawesome/pro-regular-svg-icons"
import { faTruckFast } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { INFO_MARKETPLACE } from "@util/constant"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { IMerchant, IProduct } from "@/type/Cart"
import { isChinese } from "@/util/Common"

export const DividerStyled = styled(Divider)`
  border-width: 2px 0 0 !important;
`

type Props = {
  merchant: IMerchant
  onNewQuantity: (mId: string, pId: string | null, sId: string, value: number, marketplace: string) => void
  deleteSkus: (skuIds: string[]) => void
  setDrawerImport: (value: boolean) => void
  setTotalWeight: (value: number) => void
  skusChecked: any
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
  merchants: IMerchant[]
  setMerchants: (merchants: IMerchant[]) => void
}
export const MerchantItemSection: FC<Props> = ({ merchant, onNewQuantity, onUpdateSelect, deleteSkus, setDrawerImport, setTotalWeight, skusChecked, merchants, setMerchants }) => {
  const router = useRouter()
  const { setMessage } = useMessageNotification()
  let totalSkuSelect = 0
  let totalSku = 0
  let totalProductErrorQuantity = 0
  // let totalWeight = 0
  const skus: string[] = []

  for (let index = 0; index < merchant.products?.length; index++) {
    const product = merchant.products[index]
    // const productWeight = get(product, "weight", 0)
    let totalSkuQuantity = 0
    for (let index = 0; index < product.skus?.length; index++) {
      const sku = product.skus[index]
      totalSkuQuantity = totalSkuQuantity + sku.quantity
      if (sku.checked) {
        totalSkuSelect = totalSkuSelect + 1
      }
      totalSku = totalSku + 1
      skus.push(sku.id)
    }
    if (totalSkuQuantity < product.minOrderQuantity) {
      totalProductErrorQuantity = totalProductErrorQuantity + 1
    }
    // totalWeight += productWeight * totalSkuQuantity
  }

  const isCheckAll = totalSkuSelect === totalSku

  const totalSkuQuantityChecked = merchant.products.reduce((totalWeight, s) => {
    const hasCheckedSkus = merchant.products.some((product) => product.skus.some((sku) => sku.checked))
    if (hasCheckedSkus) {
      s.skus.forEach((sku) => {
        if (sku.checked) {
          totalWeight += sku.quantity * s.weight!
        }
      })
    } else {
      s.skus.forEach((sku) => {
        totalWeight += sku.quantity * s.weight!
      })
    }
    return totalWeight
  }, 0)

  const handleUTXNK = () => {
    let listItemId: any = []
    let skus: any = []
    if (!isEmpty(skusChecked)) {
      if (skusChecked?.length <= 50) {
        const selectListItemId = uniq(skusChecked?.map((item: any) => item?.itemId)) || []
        listItemId = filter(merchant?.products, (iFil: any) => selectListItemId?.includes(iFil?.itemId))?.map((item) => item?.itemId)
        const listSkuId = skusChecked?.map((item: any) => item?.skuId) || []
        const productsSelected = !isEmpty(selectListItemId)
          ? filter(merchant?.products, (iFil: any) => selectListItemId?.includes(iFil?.itemId))?.map((item: any) => ({
              ...item,
              skus: filter(item?.skus, (iSku: any) => listSkuId?.includes(iSku?.skuId)),
              isQuantity:
                sumBy(
                  filter(item?.skus, (iSku: any) => listSkuId?.includes(iSku?.skuId) || []),
                  "quantity"
                ) >= item?.minOrderQuantity,
              isBatchSize: every(
                filter(item?.skus, (iSku: any) => listSkuId?.includes(iSku?.skuId)),
                (iSku: any) => (item?.batchSize && iSku?.quantity % item?.batchSize === 0) || !item?.batchSize
              ),
            }))
          : []
        skus = !isEmpty(listItemId) ? listItemId?.map((iMap: string) => `&${iMap}=${filter(skusChecked, { itemId: iMap })?.map((iSku) => iSku?.skuId)}`) : []
        if (every(productsSelected, (item) => item?.isQuantity && item?.isBatchSize) && !isEmpty(listItemId)) {
          router.push(`/utxnk?itemId=${listItemId}${skus}`)
        } else {
          setMessage("Thông tin sản phẩm không hợp lệ. Vui lòng kiểm tra lại")
        }
      } else {
        setMessage("Số lượng sku tối đa là 50")
      }
    } else {
      const checkProducts = merchant?.products?.map((item) => ({
        ...item,
        isQuantity: sumBy(item?.skus, "quantity") >= item?.minOrderQuantity,
        isBatchSize: every(item?.skus, (iSku: any) => (item?.batchSize && iSku?.quantity % item?.batchSize === 0) || !item?.batchSize),
      }))
      let allListSkus: any = []
      merchant?.products?.forEach((item) => {
        allListSkus = concat(allListSkus, item?.skus)
      })
      if (allListSkus?.length <= 50) {
        listItemId = merchant?.products?.map((item) => item?.itemId)
        skus = !isEmpty(listItemId) ? listItemId?.map((iMap: string) => `&${iMap}=${filter(allListSkus, { itemId: iMap })?.map((iSku) => iSku?.skuId)}`) : []
        if (every(checkProducts, (item) => item?.isBatchSize && item?.isQuantity)) {
          router.push(`/utxnk?itemId=${listItemId}${skus}`)
        } else {
          setMessage("Thông tin sản phẩm không hợp lệ. Vui lòng kiểm tra lại")
          onUpdateSelect({
            merchantId: merchant.id,
            isCheck: true,
          })
        }
      } else {
        setMessage("Số lượng sku tối đa là 50")
      }
    }
  }
  return (
    <div>
      <div className="px-2 bg-white mt-2 py-3 mx-2 rounded-xl">
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center flex-1">
            <Checkbox
              className="mr-2 "
              indeterminate={totalSkuSelect > 0 && !isCheckAll}
              checked={isCheckAll}
              onClick={() => {
                const merchantId = merchant?.id
                const isCheck = totalSkuSelect > 0 && !isCheckAll ? false : !isCheckAll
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
                                checked: isCheck,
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
            <div className="flex mt-[2px] items-center">
              {/*<FontAwesomeIcon icon={faStore} className="text-gray_300 pt-[1px] w-4 h-4" />*/}
              <img alt={""} src={INFO_MARKETPLACE[merchant?.marketplace as string]?.icon} className="h-6 w-[60px] border rounded-lg border-neutral_300" />

              <div className="text-xs text-gray_900 ml-1 mt-[1px]  ">
                {isChinese(merchant.supplier) ? (
                  <span className="">
                    {merchant.supplier} ({merchant?.supplierTranslated})
                  </span>
                ) : (
                  "Người bán từ 1688"
                )}
              </div>
            </div>
          </div>
          <FontAwesomeIcon onClick={() => deleteSkus(skus)} icon={faTrash} className="text-gray_600 pt-[1px] w-4 h-4" />
        </div>
        {totalSkuQuantityChecked >= 80 && (
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1">
              <FontAwesomeIcon icon={faTruckFast} className="text-primary text-xs" />
              <span className="capitalize text-xs font-normal text-primary">
                Ủy thác xuất nhập khẩu{" "}
                <span className="text-gray_900">
                  {totalSkuQuantityChecked.toFixed(2).toString().replace(".", ",")}
                  <span className="text-gray_300">/100kg</span>
                </span>
              </span>
            </div>
            <div
              onClick={() => {
                if (totalSkuQuantityChecked >= 100) {
                  return handleUTXNK()
                }
                setTotalWeight(totalSkuQuantityChecked)
                setDrawerImport(true)
              }}
              className="flex items-center gap-1.5 select-none"
            >
              <span className={classNames("text-xs", totalSkuQuantityChecked < 100 ? "text-gray_600" : "text-primary")}>{totalSkuQuantityChecked < 100 ? "Chi tiết" : "Đủ điều kiện"}</span>
              <FontAwesomeIcon icon={faChevronRight} className={classNames("text-xs", totalSkuQuantityChecked < 100 ? "text-gray_600" : "text-primary")} />
            </div>
          </div>
        )}
        <DividerStyled dashed className={"my-[6px]"} orientationMargin={0.5} />

        {merchant?.products.map((item: IProduct, index: number) => {
          return (
            <div key={index + "product-cart"} className={index > 0 ? "mt-2" : ""}>
              <ProductItemSection
                onUpdateSelect={onUpdateSelect}
                marketPlace={merchant?.marketplace}
                deleteSkus={deleteSkus}
                product={item}
                onNewQuantity={(pId, sId, value) => onNewQuantity(merchant.id, pId, sId, value, merchant.marketplace)}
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
