"use client"

import { BottomSection } from "./BottomSection"
import { DetailOrderSection } from "./DetailOrderSection"
import { EmptyAddressSection } from "./EmptyAddressSection"
import { EmptySection } from "./EmptySection"
import { HeaderSection } from "./HeaderSection"
import { MerchantItemSection } from "./MerchantItemSection"
import { ModalBanner } from "./ModalBanner"
import { ModalDelete } from "./ModalDelete"
import { styleDrawer } from "./styleModel"
import classNames from "classnames"
import { find, isEmpty, map } from "lodash"
import { useRouter, useSearchParams } from "next/navigation"
import React, { useEffect, useState } from "react"
import { useSetRecoilState } from "recoil"
import { Drawer } from "@component/DesignSystem/Basic/Drawer"
import { css } from "@emotion/css"
import { CartApi } from "@/api/Client/Cart"
import { Button } from "@/component/DesignSystem/Basic"
import { Message } from "@/component/DesignSystem/Basic/Message"
import { SlideUpModal } from "@/component/DesignSystem/Basic/SlideUpModal"
import { useCreateDraftOrder } from "@/hook/draft-order/useDraftOrderList"
import { useGetListAddress } from "@/hook/useAddress"
import { useGetCart } from "@/hook/useCart"
import { useTranslateMutation } from "@/hook/useTranslate"
import { cartState } from "@/recoil/cartState"
import { IMerchant, IProduct, ISku } from "@/type/Cart"

export const ListMerchantSection = () => {
  const [showDetail, setShowDetail] = React.useState(false)
  const [fistLoading, setFirstLoading] = React.useState(true)
  const [merchants, setMerchants] = React.useState<IMerchant[]>([])
  const [skuIds, setSkuIds] = useState<string[]>()
  const [deleteLoading, setDeleteLoading] = useState(false)
  const { data, isLoading, refetch } = useGetCart()
  const addressesQuery = useGetListAddress()
  const addresses = addressesQuery.data?.data || []
  const [openModalDelete, setOpenModalDelete] = useState(false)
  const [message, setMessage] = useState<string>()
  const [isOpenModalEmptyAddress, setIsOpenModalEmptyAddress] = useState(false)
  const [drawerImport, setDrawerImport] = useState(false)
  const [isModelBanner, setIsModelBanner] = useState(true)
  const [totalWeight, setTotalWeight] = useState(0)
  const router = useRouter()
  const params = useSearchParams()

  let totalSkuSelect = 0
  let totalPrice = 0
  let totalSkuQuantitySelect = 0
  let totalMerchantSelect = 0
  const skusChecked: ISku[] = []
  let errorQuantity = false
  let errorBatchSize = false
  const setCartState = useSetRecoilState(cartState)

  useEffect(() => {
    if (params?.has("isRebuy")) {
      const listSkusReBuy = params.get("listSkus")?.split(",")
      const newMerchants = data?.data || []
      if (!isEmpty(newMerchants)) {
        newMerchants[0] = {
          ...newMerchants[0],
          products: newMerchants[0]?.products?.map((iProduct: any) => ({
            ...iProduct,
            skus: iProduct?.skus?.map((iSku: any) => ({
              ...iSku,
              ...(listSkusReBuy?.includes(iSku?.skuId) && {
                checked: true,
              }),
            })),
          })),
        }
      }
      setMerchants(newMerchants)
    } else {
      setMerchants(data?.data)
    }
    setFirstLoading(false)
  }, [data, params])

  const onNewQuantity = async (mId: string, pId: string | null, sId: string, value: number, marketplace: string) => {
    try {
      const request = await CartApi.onUpdateQuantity(sId, value, marketplace)
      if (request.status == 200) {
        const skusChecked: ISku[] = []

        for (let index = 0; index < merchants?.length; index++) {
          const isSelectMerchant = false
          const merchant = merchants[index]
          for (let index = 0; index < merchant.products?.length; index++) {
            const product = merchant.products[index]

            for (let index = 0; index < product.skus?.length; index++) {
              const sku: ISku = product.skus[index]
              if (sku.checked) {
                skusChecked.push(sku)
              }
            }
          }
          if (isSelectMerchant) {
            totalMerchantSelect = totalMerchantSelect + 1
          }
        }
        updateCart()
      }
    } catch (error) {
      console.log(error)
    }
  }
  const updateCart = async () => {
    const res = await CartApi.getCart()
    const newMerchants = res?.data.map((e: any) => {
      const newProducts = e.products.map((p: any) => {
        const newSkus = p.skus.map((s: any) => {
          const newSku = skusChecked.find((s1) => s1.id == s.id)
          if (newSku) {
            return { checked: true, ...s }
          }
          return s
        })
        return { ...p, skus: newSkus }
      })
      return { ...e, products: newProducts }
    })
    setMerchants(newMerchants)
  }

  const onUpdateSelect = ({
    merchantId,
    skuId,
    productId,
    quantity,
    isCheck,
    isAll,
  }: {
    merchantId?: string
    skuId?: string
    productId?: string
    isCheck?: boolean
    quantity?: number
    isAll?: boolean
  }) => {
    const newMerchants = JSON.parse(JSON.stringify(merchants))

    for (let index = 0; index < newMerchants?.length; index++) {
      const merchant = newMerchants[index]
      for (let index = 0; index < merchant.products?.length; index++) {
        const product: IProduct = merchant.products[index]
        for (let index = 0; index < product.skus?.length; index++) {
          if (isAll) {
            product.skus[index].checked = isCheck
          } else if (merchantId && merchantId === merchant.id) {
            product.skus[index].checked = isCheck
          } else if (productId && productId === product.id) {
            product.skus[index].checked = isCheck
          } else if (skuId === product.skus[index].id) {
            if (quantity) {
              product.skus[index].quantity = quantity
            } else {
              product.skus[index].checked = isCheck
            }
          }
        }
      }
    }
    setMerchants(newMerchants)
  }

  const findSalePriceByQuantity = (sku: ISku, totalSkuQuantityChecked: number, pricePolicy?: string) => {
    if (!sku.checked) return sku.price
    if (!sku.msrpPolicy) return sku.price
    try {
      const data = JSON.parse(pricePolicy ?? "")
      for (let i = data?.length - 1; i >= 0; i--) {
        if (totalSkuQuantityChecked >= data[i].minQuantity) {
          return data[i].salePrice
        }
      }
      return sku.price
    } catch (error) {
      return sku.price
    }
  }

  for (let index = 0; index < merchants?.length; index++) {
    let isSelectMerchant = false
    const merchant = merchants[index]
    for (let index = 0; index < merchant.products?.length; index++) {
      const product = merchant.products[index]
      let totalSkuQuantityChecked = 0
      const batchSize = product.batchSize ?? 1

      for (let index = 0; index < product.skus?.length; index++) {
        const sku = product.skus[index]
        if (sku.checked) {
          totalSkuQuantityChecked = totalSkuQuantityChecked + sku.quantity
        }
      }
      if (totalSkuQuantityChecked && totalSkuQuantityChecked < product.minOrderQuantity) {
        errorQuantity = true
      }

      for (let index = 0; index < product.skus?.length; index++) {
        const sku: ISku = product.skus[index]
        if (sku.checked) {
          skusChecked.push(sku)
          isSelectMerchant = true
          totalSkuSelect = totalSkuSelect + 1

          totalPrice = totalPrice + findSalePriceByQuantity(sku, totalSkuQuantityChecked, product.pricePolicy) * sku.quantity
          totalSkuQuantitySelect = totalSkuQuantitySelect + sku.quantity
          if (batchSize && batchSize !== 1 && sku.quantity && Number(sku.quantity) % batchSize !== 0) {
            errorBatchSize = true
          }
        }
      }
    }
    if (isSelectMerchant) {
      totalMerchantSelect = totalMerchantSelect + 1
    }
  }

  const onNextPage = () => {
    if (totalMerchantSelect > 5 && totalSkuSelect > 0) {
      setMessage("Bạn chỉ được chọn tối đa 5 nhà cung cấp")
      setTimeout(() => {
        setMessage("")
      }, 3000)
    } else if (errorQuantity) {
      setMessage("Số lượng sản phẩm chưa đạt số lượng tối thiểu")
      setTimeout(() => {
        setMessage("")
      }, 3000)
    } else {
      if (totalSkuSelect > 0) {
        const skus = []
        for (let index = 0; index < merchants?.length; index++) {
          const merchant = merchants[index]
          for (let index = 0; index < merchant.products?.length; index++) {
            const product = merchant.products[index]
            for (let index = 0; index < product.skus?.length; index++) {
              const sku = product.skus[index]
              if (sku.checked) {
                skus.push(sku)
              }
            }
          }
        }
        // console.log(skusChecked)
        localStorage.setItem("skuSelected", JSON.stringify(skusChecked))

        if (addresses && addresses?.length < 1) {
          setIsOpenModalEmptyAddress(true)
          setCartState({
            skus: skusChecked.map((ele: ISku) => ele.id),
            depositOnDemand: 100,
          })
        } else {
          const defaultAdd = find(addresses, { defaultAddress: true })
          const add = addresses && addresses.length > 0 ? addresses[0]?.id : ""
          mutation.mutate(
            {
              skus: skusChecked.map((ele: ISku) => ele.id),
              addressId: !isEmpty(defaultAdd) ? defaultAdd?.id : add,
              depositOnDemand: 100,
            },
            {
              onSuccess: () => {
                // @ts-ignore: Add google analytics
                window["gtag"]("event", "begin_checkout", {
                  platform: "mobile_web",
                  data: JSON.stringify({
                    skus: skusChecked.map((ele: ISku) => ele.id),
                    addressId: !isEmpty(defaultAdd) ? defaultAdd?.id : add,
                  }),
                })
              },
              onError(error: any) {
                if (error?.response?.data?.title === "quantity_product_ineligible") {
                  setMessage("Số lượng sản phẩm chưa đạt số lượng tối thiểu")
                  refetch()
                } else if (error?.response?.data?.title === "skus_invalid") {
                  setMessage("Số lượng thuộc tính sản phẩm được chọn mua không vượt quá 50 mỗi shop")
                } else if (error?.response?.data?.title === "warehouse_location_not_mapped") {
                  setMessage("Địa chỉ nhận hàng chưa hỗ trợ")
                } else {
                  setMessage(error.response?.data?.title)
                }
                setTimeout(() => {
                  setMessage("")
                }, 3000)
              },
            }
          )
        }
      }
    }
  }

  const mutation = useCreateDraftOrder((response: any) => {
    if (!isEmpty(response?.data)) {
      router.push(`/cart-confirm?drafts=${response?.data?.orderViews.map((e: any) => e.code).toString()}`)
    } else {
      setMessage("Sản phẩm không tồn tại, vui lòng thử lại sau")
    }
  })

  const deleteSkus = async (skuIds?: string[], isSubmit?: boolean) => {
    if (!isSubmit) {
      setSkuIds(skuIds)
      setOpenModalDelete(true)
    } else {
      if (openModalDelete) setOpenModalDelete(false)

      try {
        setDeleteLoading(true)
        setOpenModalDelete(false)

        const request = await CartApi.onDeleteSkus(skuIds ?? [])
        if (request.status == 200) {
          let newMerchants = JSON.parse(JSON.stringify(merchants)) as IMerchant[]
          for (let index = 0; index < newMerchants?.length; index++) {
            const merchant = newMerchants[index]
            for (let index = 0; index < merchant.products?.length; index++) {
              merchant.products[index].skus = merchant.products[index].skus.filter((s: ISku) => !skuIds?.includes(s.id))
            }
            newMerchants[index].products = newMerchants[index].products.filter((p) => p.skus?.length > 0)
          }
          setMessage("Bạn đã xóa sản phẩm thành công")
          newMerchants = newMerchants.filter((m) => m.products?.length > 0)
          setMerchants(newMerchants)
          setTimeout(() => {
            setMessage("")
          }, 2000)
          setDeleteLoading(false)
          updateCart()
          // @ts-ignore: Add google analytics
          window["gtag"]("event", "remove_from_cart", {
            platform: "mobile_web",
            data: JSON.stringify(skuIds),
          })
        }
      } catch (error) {
        setMessage("Bạn đã xóa sản phẩm thất bại")
        setTimeout(() => {
          setMessage("")
        }, 2000)
        setDeleteLoading(false)
      }
    }
  }

  useEffect(() => {
    // @ts-ignore: Add google analytics
    if (typeof window["gtag"] === "function") {
      // @ts-ignore: Add google analytics
      window["gtag"]("event", "view_cart", {
        platform: "mobile_web",
      })
    }
  }, [])

  const { mutate: onTranslate, data: dataSupplier } = useTranslateMutation()

  useEffect(() => {
    if (data) {
      const suppliers = map(data?.data, (item) => ({
        supplier: item.supplier || "",
        supplierId: item.supplierId || "",
      }))
      onTranslate({ data: suppliers })
    }
  }, [onTranslate, data])

  return (
    <div className="h-full">
      <HeaderSection totalSkuSelect={totalSkuSelect} deleteSkus={() => deleteSkus(skusChecked.map((s) => s.id))} />
      <div className={classNames("overflow-y-auto flex flex-col w-full bg-gradient-to-b from-[#F1F1F3] via-[#ECECED] to-[#F1F1F3] h-[calc(100vh-21px)]")}>
        {!isLoading ? (
          data?.data.length > 0 ? (
            <div className={classNames("mt-12", drawerImport ? "overflow-hidden" : "mb-[132px]")}>
              {(merchants || []).map((item: IMerchant, index: React.Key | null | undefined) => {
                return (
                  <div key={index}>
                    <MerchantItemSection
                      setTotalWeight={setTotalWeight}
                      merchant={{
                        ...item,
                        supplierTranslated: find(dataSupplier, (s) => s.supplier === item.supplier)?.translated,
                      }}
                      onNewQuantity={onNewQuantity}
                      onUpdateSelect={onUpdateSelect}
                      deleteSkus={deleteSkus}
                      merchants={merchants}
                      setMerchants={setMerchants}
                      setDrawerImport={setDrawerImport}
                      skusChecked={skusChecked}
                    />
                  </div>
                )
              })}
            </div>
          ) : (
            !fistLoading && <EmptySection />
          )
        ) : (
          <div></div>
        )}
      </div>
      <SlideUpModal
        isOpen={showDetail}
        xmarkClassName={"top-4 right-6"}
        onCancel={() => {
          setShowDetail(false)
        }}
        showXmark={true}
      >
        <DetailOrderSection
          isDisabled={isLoading || deleteLoading || mutation.isPending}
          errorQuantity={errorQuantity}
          isSubmitting={mutation.isPending}
          onSubmit={onNextPage}
          totalSkuSelect={totalSkuSelect}
          totalSkuQuantitySelect={totalSkuQuantitySelect}
          totalPrice={totalPrice}
          totalMerchantSelect={totalMerchantSelect}
          totalMerchant={merchants?.length}
        />
      </SlideUpModal>
      {isOpenModalEmptyAddress && (
        <Drawer
          placement={"bottom"}
          showCloseIcon={false}
          onClose={() => {
            setShowDetail(false)
            setIsOpenModalEmptyAddress(false)
          }}
        >
          <EmptyAddressSection />
        </Drawer>
      )}
      <BottomSection
        errorBatchSize={errorBatchSize}
        setShowDetail={setShowDetail}
        isCheckAll={totalSkuSelect === merchants?.[0]?.totalSku}
        totalSkuSelect={totalSkuSelect}
        totalSkuQuantitySelect={totalSkuQuantitySelect}
        totalPrice={totalPrice}
        totalMerchantSelect={totalMerchantSelect}
        totalMerchant={merchants?.length}
        onNextPage={onNextPage}
        errorQuantity={errorQuantity}
        isDisabled={isLoading || deleteLoading || mutation.isPending}
        isSubmitting={mutation.isPending}
        onUpdateSelect={onUpdateSelect}
        totalSku={merchants?.[0]?.totalSku ?? 0}
      />
      <ModalDelete isOpen={openModalDelete} onCancel={() => setOpenModalDelete(false)} onSubmit={() => deleteSkus(skuIds, true)} skuIds={skuIds} />
      {message && <Message content={message} />}
      <ModalBanner isModelBanner={isModelBanner} setIsModelBanner={setIsModelBanner} />
      <Drawer
        open={drawerImport}
        onClose={() => setDrawerImport(false)}
        className={styleDrawer}
        placement="bottom"
        title={<span className="text-sm font-medium text-gray_900 text-left w-full">Sắp đủ điều kiện Ủy Thác Xuất Nhập Khẩu</span>}
        showCloseIcon
        closeIconClassName={classNames(
          "text-gray_300",
          css({
            top: "4px !important",
          })
        )}
      >
        <div className="flex flex-col gap-4 mt-4 items-center">
          <img src="cart/icon_cuate2.svg" alt="" className="w-[135px]" />
          <span className="text-xs font-normal text-gray_900 px-4">
            Bạn còn thiếu
            <span className="text-red_800 mx-0.5 ">{(100 - totalWeight).toFixed(2).replace(".", ",")}kg</span>
            nữa để đủ điều kiện đi theo luồng ủy thác xuất nhập khẩu
          </span>
          <div className="border-t border-neutral_300 w-full"></div>
          <div className="px-4 w-full">
            <Button onClick={() => setDrawerImport(false)} size="large" title="Tôi đã hiểu" className="w-full" />
          </div>
        </div>
      </Drawer>
      )
    </div>
  )
}
