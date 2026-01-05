"use client"

import { Badge, Divider, Form, Image, Button } from "antd"
import classNames from "classnames"
import { filter, find, findIndex, isEmpty, isEqual, last, map, some, sumBy, uniq } from "lodash"
import React, { Fragment, useEffect, useState } from "react"
import { InputQuantity } from "@/component/DesignSystem/Basic/InputQuantity"
import { useCurrency } from "@/hook/currency"
import { IProductDetail } from "@/type/ProductDetail"

type Props = {
  variantProperties: any
  formRef: any
  product: IProductDetail
  setMainMedia: (data: { url?: string; type?: string }) => void
  setMessage?: (text: string) => void
}

export const ProductAttributes: React.FC<Props> = ({ variantProperties, formRef, product, setMainMedia, setMessage }) => {
  const [optionFeatures, setOptionFeature] = useState<any>([])
  const { convertOriginToTargetCurrency, formatOriginCurrency } = useCurrency()
  const [showAttr, setShowAttr] = useState<boolean>(false)

  useEffect(() => {
    if (!isEmpty(variantProperties)) {
      const arraysVariants = Object.values(variantProperties)
      const allSkus = product?.skus?.map((item: any) => ({
        oid: item?.oid,
        variants: !isEmpty(item?.variantProperties) ? uniq(map(item?.variantProperties, "value")) : [],
        stock: item?.stock,
        specId: item?.specId,
        salePrice: item?.salePrice ? item?.salePrice : product?.productSaleInfoView?.pricePolicyViews[0]?.salePrice,
      }))
      const options = !isEmpty(arraysVariants)
        ? arraysVariants?.map((item: any) => ({
            title: !isEmpty(item) ? item[0]?.name : "",
            values: !isEmpty(item)
              ? item?.map((iSmall: any) => ({
                  id: iSmall?.id,
                  image: iSmall?.skuImageUrl || "",
                  oids: iSmall?.oids,
                  value: iSmall?.value,
                  stock: !isEmpty(allSkus) ? filter(allSkus, (iFil: any) => iFil?.variants?.includes(iSmall.value) && iSmall?.oids?.includes(iFil?.oid)) : [],
                }))
              : [],
          }))
        : []
      const firstVariant = !isEmpty(arraysVariants)
        ? (arraysVariants[0] as any)?.map((item: any, index: number) => ({
            id: item?.id,
            value: item?.value,
            active: arraysVariants.length > 1 && index === 0,
            quantity: 0,
            price: 0,
            variants: [],
            totalPrice: 0,
            oids: item?.oids || [],
          }))
        : []
      if (!isEmpty(firstVariant)) {
        formRef.setFieldValue("variants", firstVariant)
      }
      setOptionFeature(options)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variantProperties, product])

  const handleVariants = (data: any, variants: any, type: "first" | "second", currentQuantity?: number, specId?: any) => {
    if (type === "first") {
      const sliceVariants = variants?.map((item: any) => ({
        ...item,
        active: false,
      }))
      const currentIndex = findIndex(sliceVariants, (iFind: any) => iFind?.value === data?.value && iFind?.id === data?.id)
      if (!isEmpty(sliceVariants[currentIndex])) {
        sliceVariants[currentIndex] = {
          ...sliceVariants[currentIndex],
          active: true,
        }
      }
      formRef.setFieldValue("variants", sliceVariants)
    }
    if (type === "second") {
      //Tim thuoc tinh dang active
      const variantActive = find(variants || [], { active: true })
      const arrayVariants = !isEmpty(variantActive) ? [variantActive?.value, data?.value] : [data?.value]
      const filterDiffCurrent = !isEmpty(variantActive) ? filter(variants, (iFil) => iFil?.id !== variantActive?.id) : filter(variants, (iFil) => iFil?.id !== data?.id)
      const sumArrDiff = !isEmpty(filterDiffCurrent) ? sumBy(filterDiffCurrent, "quantity") : 0
      const variantActiveDiff = !isEmpty(variantActive) ? filter(variantActive?.variants, (iFil: any) => !isEqual([variantActive?.value, iFil?.value], arrayVariants)) : []
      const totalActiveDiff = !isEmpty(variantActiveDiff) ? sumBy(variantActiveDiff, "quantity") : 0
      const totalQuantity = sumArrDiff + totalActiveDiff + Number(currentQuantity)
      // Tim gia
      const pricePolices: any = product?.productSaleInfoView?.pricePolicyViews || []
      const fitArrayPrices: any = !isEmpty(pricePolices)
        ? Number(totalQuantity) >= pricePolices[0]?.minQuantity
          ? filter(pricePolices, (iFil: any) => (totalQuantity || 0) >= iFil?.minQuantity)
          : [pricePolices[0]]
        : []
      const selectPrice: any = pricePolices.length > 1 ? last(fitArrayPrices) : find(data?.stock || [], (iFind: any) => JSON.stringify(iFind?.variants) === JSON.stringify(arrayVariants)) || {}
      const fitPrice = !isEmpty(selectPrice) ? selectPrice?.salePrice : 0
      const unitPrice = find(data?.stock || [], (iFind: any) => JSON.stringify(iFind?.variants) === JSON.stringify(arrayVariants))?.salePrice || null
      // Check variant moi
      const newVariants = variants?.slice()
      const currentIndex = findIndex(newVariants, (iFind: any) => iFind?.active)

      if (!isEmpty(newVariants[currentIndex])) {
        const smallActive = newVariants[currentIndex]?.variants
        const currentSecondVariant = find(smallActive, { value: data?.value })
        if (!isEmpty(currentSecondVariant)) {
          const indexSecondeVariant = findIndex(smallActive, (iFind: any) => iFind?.value === data?.value)
          smallActive[indexSecondeVariant] = {
            ...smallActive[indexSecondeVariant],
            quantity: currentQuantity,
            price: Number(fitPrice),
            unitPrice: unitPrice,
          }
        } else {
          smallActive.push({
            value: data?.value,
            specId: specId,
            quantity: currentQuantity,
            price: Number(fitPrice),
            unitPrice: unitPrice,
          })
        }
        newVariants[currentIndex] = {
          ...newVariants[currentIndex],
          variants: smallActive,
          quantity: sumBy(smallActive, "quantity"),
          totalPrice: sumBy(smallActive, (iSum: any) => Number(iSum?.quantity) * Number(iSum?.price)),
        }
        const updatedVariants =
          pricePolices.length > 1
            ? newVariants?.map((item: any) => ({
                ...item,
                variants: item?.variants?.map((iSmall: any) => ({
                  ...iSmall,
                  price: Number(fitPrice),
                })),
                quantity: sumBy(item?.variants, "quantity"),
                totalPrice: sumBy(item?.variants, (iSum: any) => Number(iSum?.quantity) * Number(fitPrice)),
              }))
            : newVariants
        formRef.setFieldValue("variants", updatedVariants)
      } else {
        const indexChange: number = findIndex(newVariants, (iFind: any) => iFind?.value === data?.value && iFind?.id === data?.id)
        if (!isEmpty(newVariants[indexChange])) {
          newVariants[indexChange] = {
            ...newVariants[indexChange],
            quantity: currentQuantity,
            specId: specId,
            unitPrice: unitPrice,
            price: Number(fitPrice),
            totalPrice: Number(fitPrice) * Number(currentQuantity),
          }
          const updatedVariants = newVariants?.map((iMap: any) => ({
            ...iMap,
            price: Number(fitPrice),
            totalPrice: Number(fitPrice) * Number(iMap?.quantity),
          }))
          formRef.setFieldValue("variants", pricePolices.length > 1 ? updatedVariants : newVariants)
          // formRef.setFieldValue("variants", updatedVariants)
        }
      }
    }
  }

  return (
    <div>
      <Form.Item name="variants" hidden></Form.Item>
      {!isEmpty(optionFeatures) &&
        optionFeatures?.map((item: any, index: number) => {
          return (
            <Fragment key={index}>
              {index > 0 && index < optionFeatures.length && <Divider className="m-0 mt-4" />}
              <div key={index} className="py-2">
                {index === 0 && optionFeatures.length > 1 ? (
                  <>
                    <div className="text-sm text-gray_900 uppercase font-medium">{item?.title}</div>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      {item?.values?.map((iValue: any, iIndex: number) => {
                        return (
                          <div key={iIndex}>
                            <Form.Item noStyle shouldUpdate={(pre: any, next: any) => pre.variants !== next.variants}>
                              {({ getFieldValue }: any) => {
                                const variants = getFieldValue("variants")
                                const currentVariant = find(variants || [], (iFind) => iFind?.value === iValue?.value && iFind?.id === iValue?.id)
                                return (
                                  <>
                                    {!isEmpty(currentVariant?.variants) && sumBy(currentVariant?.variants, "quantity") > 0 ? (
                                      <div className="relative">
                                        <div
                                          className={`flex items-center pr-3 ${iValue?.image ? "pl-0" : ""} rounded border m-0 bg-gray_50 ${
                                            currentVariant?.active ? "bg-orange_200 text-orange_800" : ""
                                          } cursor-pointer  ${currentVariant?.active ? "border-primary" : "hover:border-gray_200"}`}
                                          onClick={() => {
                                            handleVariants(iValue, variants, "first")
                                            if (iValue?.image) {
                                              setMainMedia({
                                                url: iValue?.image,
                                                type: "image",
                                              })
                                            }
                                          }}
                                        >
                                          {some(item?.values, (iValue: any) => iValue?.image) && (
                                            <Image
                                              className={classNames("h-[30px] w-[30px] aspect-square mr-2 rounded", {
                                                "p-2 bg-gray_50": !iValue?.image,
                                              })}
                                              src={iValue?.image || "/img/empty_product_image.png"}
                                              alt="color"
                                            />
                                          )}
                                          <p className="text-xs m-1">{iValue?.value}</p>
                                        </div>
                                        <Badge overflowCount={9999} style={{ fontSize: "10px" }} size="small" className="absolute top-[-8px] right-0" count={`x${currentVariant?.quantity}`} />
                                      </div>
                                    ) : (
                                      <div
                                        className={`flex items-center pr-3 ${iValue?.image ? "pl-0" : ""} rounded border m-0 bg-gray_50 ${
                                          currentVariant?.active ? "bg-orange_200 text-orange_800" : ""
                                        } cursor-pointer  ${currentVariant?.active ? "border-primary" : "hover:border-gray_200"}`}
                                        onClick={() => {
                                          handleVariants(iValue, variants, "first")
                                          if (iValue?.image) {
                                            setMainMedia({
                                              url: iValue?.image,
                                              type: "image",
                                            })
                                          }
                                        }}
                                      >
                                        {some(item?.values, (iValue: any) => iValue?.image) && (
                                          <Image
                                            className={classNames("h-[30px] w-[30px]  aspect-square mr-2 rounded ", {
                                              "p-2 bg-gray_50": !iValue?.image,
                                            })}
                                            src={iValue?.image || "/img/empty_product_image.png"}
                                            alt="color"
                                          />
                                        )}
                                        <p className="text-xs m-1">{iValue?.value}</p>
                                      </div>
                                    )}
                                  </>
                                )
                              }}
                            </Form.Item>
                          </div>
                        )
                      })}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-sm text-gray_900 py-2 uppercase font-medium">
                      {item?.title}
                      {product?.batchSize && product?.batchSize > 1 && (
                        <div className="normal-case text-gray_700 text-xs">
                          (Người bán yêu cầu mua theo lô, mỗi lô <span className="font-medium text-gray_900">{product?.batchSize}</span> sản phẩm)
                        </div>
                      )}
                    </div>
                    <div className={'pt-2 overflow-hidden ' + (showAttr ? 'h-full' : 'md:h-[120px] lg:h-[168px]')}>
                      {item?.values?.map((iValue: any, iIndex: number) => {
                        return (
                          <Form.Item key={iIndex} noStyle shouldUpdate={(pre: any, next: any) => pre.variants !== next.variants}>
                            {({ getFieldValue }: any) => {
                              const variants = getFieldValue("variants")
                              const variantActive = find(variants || [], { active: true })
                              const currentSmallVariant = !isEmpty(variantActive) ? find(variantActive?.variants || [], { value: iValue?.value }) : find(variants || [], { value: iValue?.value })
                              const arrayVariants = !isEmpty(variantActive) ? [variantActive?.value, iValue?.value] : [iValue?.value]
                              const currentStock = find(iValue?.stock || [], (iFind: any) => JSON.stringify(iFind?.variants) === JSON.stringify(arrayVariants)) || {}
                              // const isVariantsOriginal = !find(variants || [], (iFind: any) => iFind?.quantity > 0)
                              const specId = currentStock?.specId || null
                              
                              const totalQuantity = !isEmpty(variants) ? sumBy(variants, "quantity") : 0
                              const pricePolices: any = product?.productSaleInfoView?.pricePolicyViews || []
                              const fitArrayPrices: any =
                                !isEmpty(pricePolices) && pricePolices?.length > 1
                                  ? Number(totalQuantity) >= pricePolices[0]?.minQuantity
                                    ? filter(pricePolices, (iFil: any) => (totalQuantity || 0) >= iFil?.minQuantity)
                                    : [pricePolices[0]]
                                  : []
                              const currentPrice = !isEmpty(fitArrayPrices) ? (last(fitArrayPrices) as any)?.salePrice : null
                              const initialPrice: any =
                                product?.productSaleInfoView?.pricePolicyViews?.length > 1 ? product?.productSaleInfoView?.pricePolicyViews[0]?.salePrice : currentStock?.salePrice
                              return (
                                !isEmpty(currentStock) && (
                                  <div className={`grid grid-cols-3 gap-2 items-center ${iIndex !== 0 ? "mt-4" : ""}`}>
                                    <div className="col-span-2">
                                      <div className="flex items-center">
                                        {some(item?.values, (iValue: any) => iValue?.image) && (
                                          <Image
                                            className={classNames("!w-[30px] !h-[30px] mr-2 rounded cursor-pointer  aspect-square ", {
                                              "p-2 bg-gray_50": !iValue?.image,
                                            })}
                                            src={iValue?.image || "/img/empty_product_image.png"}
                                            alt="color"
                                            onClick={() => {
                                              setMainMedia({
                                                url: iValue?.image,
                                                type: "image",
                                              })
                                            }}
                                          />
                                        )}
                                        <div>
                                          <div className="pb-1">
                                            <p className="text-gray_900 m-0 text-xs">
                                              {!!currentSmallVariant?.quantity && (
                                                <Badge style={{ fontSize: "10px" }} className="mr-1 z-[900]" size="small" overflowCount={9999} count={`x${currentSmallVariant?.quantity}`} />
                                              )}
                                              {iValue?.value}
                                            </p>
                                          </div>

                                          <div className={`flex items-center`}>
                                            <div className="text-xs text-gray_600">
                                              <span>{formatOriginCurrency(currentPrice || Number(initialPrice), true)?.formattedAmount}</span>
                                              <span className="text-[10px]">({convertOriginToTargetCurrency(currentPrice || Number(initialPrice), true)?.formattedAmount})</span>
                                            </div>
                                            <Divider type="vertical" />
                                            <div className="text-xs text-gray_600 text-right">{!isEmpty(currentStock) ? currentStock?.stock : 0} sp</div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className={`${!isEmpty(currentStock) && currentStock?.stock > 0 ? "" : "flex items-center justify-center"}`}>
                                      {!isEmpty(currentStock) && currentStock?.stock > 0 ? (
                                        <InputQuantity
                                          min={0}
                                          disabled={isEmpty(currentStock) || (!isEmpty(currentStock) && currentStock?.stock === 0)}
                                          value={!isEmpty(currentSmallVariant) ? currentSmallVariant?.quantity : 0}
                                          className="w-full"
                                          onChange={(e) => {
                                            if (setMessage) {
                                              setMessage("")
                                            }
                                            const maxValue: any = !isEmpty(currentStock) ? currentStock?.stock : 0
                                            let newValue = Math.floor(Number(e))
                                            if (Number(e) && Number(e) > maxValue) {
                                              if (setMessage) {
                                                setMessage(`Số lượng sản phẩm không thể lớn hơn ${maxValue}`)
                                              }
                                              newValue = maxValue
                                            }
                                            handleVariants(iValue, variants, "second", newValue, specId)
                                          }}
                                          setValue={(e) => {
                                            handleVariants(iValue, variants, "second", Math.floor(Number(e)), specId)

                                            if (optionFeatures.length === 1) {
                                              if (iValue?.image) {
                                                setMainMedia({
                                                  url: iValue?.image,
                                                  type: "image",
                                                })
                                              }
                                            }
                                          }}
                                          maxValue={!isEmpty(currentStock) ? currentStock?.stock : 0}
                                          propType="product-detail"
                                          setMessage={setMessage}
                                          batchSize={product?.batchSize || 1}
                                        />
                                      ) : (
                                        <div className="text-gray_300 text-center text-xs">Hết hàng</div>
                                      )}
                                      {product?.batchSize && product?.batchSize > 1 && (
                                        <>
                                          {!isEmpty(currentSmallVariant) && currentSmallVariant?.quantity % product?.batchSize !== 0 && (
                                            <div className="text-xs text-primary text-center mt-2">Phải là bội của {product?.batchSize}</div>
                                          )}
                                        </>
                                      )}
                                    </div>
                                  </div>
                                )
                              )
                            }}
                          </Form.Item>
                        )
                      })}
                    </div>
                    <div className="relative mt-3 pb-4 hidden md:block">
                      <Divider className="mb-2 mt-0 bg-neutral_300" />
                      <div className="text-center absolute w-full top-0">
                        <Button className="tex-sm flex-1 ml-2 mr-4 h-full border-t-0 rounded-none border-gray-200" onClick={() => setShowAttr(!showAttr)}>
                          {showAttr ? 'Thu gọn' : 'Xem thêm'}
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Fragment>
          )
        })}
      {/*<div className={"h-[112px]"}></div>*/}
    </div>
  )
}
