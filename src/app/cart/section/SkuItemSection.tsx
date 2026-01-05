import { Checkbox } from "antd"
import { map } from "lodash"
import React, { FC } from "react"
import { faBox } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { InputQuantity } from "@/component/DesignSystem/Basic/InputQuantity"
import { Message } from "@/component/DesignSystem/Basic/Message"
import { useCurrency } from "@/hook/currency"
import { IMerchant, IProduct, ISku } from "@/type/Cart"

type Props = {
  product: IProduct
  sku: ISku
  onNewQuantity?: (id: string, value: number) => void
  errorMinQuantity?: boolean
  minOrderQuantity?: number
  merchant: IMerchant
  merchants: IMerchant[]
  setMerchants: (merchants: IMerchant[]) => void
}

export const SkuItemSection: FC<Props> = ({ product, sku, onNewQuantity, errorMinQuantity, minOrderQuantity, merchant, merchants, setMerchants }) => {
  const { convertOriginToTargetCurrency, formatOriginCurrency } = useCurrency()
  const [message, setMessage] = React.useState<string>("")
  const [currentValue, setValue] = React.useState<number>(sku.quantity)
  const attributes = sku.attributes
  const atts = attributes ? JSON.parse(attributes) : []
  const image = sku.images ? sku.images : ""
  let value = ""
  if (atts.length > 0) {
    atts.forEach((item: any, index: number) => {
      value += (index > 0 ? ", " : "") + item.value
    })
  }

  return (
    <div className="ml-6 mt-2">
      {message && <Message content={message} />}
      <div className="md:flex items-start justify-between md:mt-4">
        <div className="flex flex-row mt-4 md:mt-0 md:basis-1/2 md:shrink-0">
          <div className="mt-1">
            <Checkbox
              value={sku.checked}
              checked={sku.checked}
              onClick={() => {
                const merchantId = merchant?.id
                const skuId = sku.id
                const isCheck = !sku.checked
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
                                checked: skuId === s.id ? isCheck : s.checked,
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
          </div>
          <div>
            {image == "" ? (
              <div className="w-[32px] h-[32px] rounded ml-2 bg-gray_50 justify-center flex flex-row content-center items-center">
                <FontAwesomeIcon icon={faBox} className="text-gray_300 pt-[1px] w-3 h-3" />
              </div>
            ) : (
              <img src={image} className=" rounded ml-2  w-[32px] h-[32px]" />
            )}
          </div>
          <div className="flex flex-row bg-gray_50 items-center ml-2 rounded px-2 w-full h-[32px]">
            <div className="text-[12px] text-gray_600   line-clamp-1">{value}</div>
          </div>
        </div>
        <div className="flex flex-row justify-between items-center w-full mt-2 md:mt-0 md:ml-6 md:flex-row-reverse">
          <div className="text-[14px] font-semibold text-primary">
            {formatOriginCurrency(sku.price)?.formattedAmount} <span className="text-xs font-normal text-gray_600"> ({convertOriginToTargetCurrency(sku.price)?.formattedAmount})</span>
          </div>
          <div className="w-[160px]">
            <InputQuantity
              min={1}
              className="w-full line-height-1"
              propType="cart"
              maxValue={typeof sku.inventory == "string" ? parseInt(sku.inventory) : 99999}
              value={sku.quantity}
              onChange={(e) => {
                setValue(Number(e))
              }}
              size="middle"
              setMessage={setMessage}
              onPressEnter={() => {
                if (!currentValue) {
                  setMessage("Số lượng sản phẩm phải lớn hơn 0")
                  setTimeout(() => {
                    setMessage("")
                  }, 1000)
                  return
                }
                if (Number(currentValue) > (typeof sku.inventory == "string" ? parseInt(sku.inventory) : 99999)) {
                  setMessage(`Số lượng tối đa có thể mua là ${sku.inventory}`)
                  onNewQuantity && onNewQuantity(sku.skuId, Number(sku.inventory))
                  setTimeout(() => {
                    setMessage("")
                  }, 1000)

                  return
                }
                if (Number(currentValue) < 1) {
                  setMessage("Số lượng sản phẩm phải lớn hơn 0")
                  setTimeout(() => {
                    setMessage("")
                  }, 1000)
                  return
                }
                onNewQuantity && onNewQuantity(sku.skuId, Number(currentValue))
              }}
              onBlur={() => {
                if (!currentValue) {
                  setMessage("Số lượng sản phẩm phải lớn hơn 0")
                  setTimeout(() => {
                    setMessage("")
                  }, 1000)
                  return
                }
                if (Number(currentValue) > (typeof sku.inventory == "string" ? parseInt(sku.inventory) : 99999)) {
                  setMessage(`Số lượng tối đa có thể mua là ${sku.inventory}`)
                  onNewQuantity && onNewQuantity(sku.skuId, Number(sku.inventory))
                  setTimeout(() => {
                    setMessage("")
                  }, 1000)

                  return
                }
                if (Number(currentValue) < 1) {
                  setMessage("Số lượng sản phẩm phải lớn hơn 0")
                  setTimeout(() => {
                    setMessage("")
                  }, 1000)
                  return
                }
                onNewQuantity && onNewQuantity(sku.skuId, Number(currentValue))
              }}
              setValue={(e) => {
                if (Number(e) > (typeof sku.inventory == "string" ? parseInt(sku.inventory) : 99999)) {
                  setMessage(`Số lượng tối đa có thể mua là ${sku.inventory}`)
                  setTimeout(() => {
                    setMessage("")
                  }, 1000)
                  return
                }
                if (Number(e) < 1) {
                  setMessage("Số lượng sản phẩm phải lớn hơn 0")
                  setTimeout(() => {
                    setMessage("")
                  }, 1000)
                  return
                }
                onNewQuantity && onNewQuantity(sku.skuId, Number(e))
              }}
              batchSize={product?.batchSize || 1}
            />
            {product?.batchSize && product?.batchSize !== 1 && sku.quantity && Number(sku.quantity) % product?.batchSize !== 0 && (
              <div className="text-xs text-primary mt-2 text-center">Phải là bội của {product?.batchSize}</div>
            )}
          </div>
        </div>
      </div>
      {errorMinQuantity && sku.checked && <div className="text-end text-red_700 text-[10px] font-normal mt-2">{`Chưa đạt số lượng tối thiểu là ${minOrderQuantity}`}</div>}
    </div>
  )
}
