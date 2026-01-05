"use client"

import { FooterAction } from "./FooterAction"
import { HeaderAction } from "./HeaderAction"
import { ProductInfo } from "./ProductInfo"
import { ProductAttributes } from "./ProductProperties"
import { ProductRateInfo } from "./ProductRateInfo"
import { ProductSameSupplier } from "./ProductSameSupplier"
import { MediaProduct } from "./SliderMediaProduct"
import { Button, Divider, Drawer, Form, Image, Skeleton, Row, Col } from "antd"
import classNames from "classnames"
import { concat, filter, get, groupBy, isEmpty, isEqual, isNil, map, max, min, sumBy, uniq, uniqBy } from "lodash"
import { useRouter } from "next/navigation"
import React, { useEffect, useMemo, useState } from "react"
import { useRecoilState } from "recoil"
import { ProductAnalytic } from "@app/products/[slug]/section/ProductAnalytics"
import { PreviewFee } from "@app/products/Components/PreviewFee"
import { SelectAddressBook } from "@app/products/Components/SelectAddressBook"
import { css } from "@emotion/css"
import { faXmarkLarge } from "@fortawesome/pro-regular-svg-icons"
import { faClose } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { locationGetFee } from "@recoil/location"
import { Profile } from "@type/Profile"
// import { DeliveryTime } from "@app/products/[slug]/section/DeliveryTime"
import { ProductApi } from "@/api/Client/ProductApi"
import { Message } from "@/component/DesignSystem/Basic/Message"
import { useCurrency } from "@/hook/currency"
import { IProductDetail } from "@/type/ProductDetail"
import { renderMinQuantity } from "@/util/Common"

const drawerStyle = css`
  .ant-drawer-content-wrapper,
  .ant-drawer-content {
    border-radius: 16px 16px 0 0;
  }

  .ant-drawer-header {
    border-bottom: none;
  }

  .drawer-select-address-book {
    .ant-drawer-body {
      padding-top: 0;
    }
  }
`

type Props = {
  product: IProductDetail
  userLogged: Profile | null
}

export const ProductDetailSection: React.FC<Props> = ({ product, userLogged }) => {
  const { convertOriginToTargetCurrency, formatOriginCurrency } = useCurrency()
  const [formRef] = Form.useForm()
  const [openDrawer, setOpenDrawer] = useState<boolean>(false)
  const [openModalSelectAddress, setOpenModalSelectAddress] = useState(false)
  const [location, setLocation] = useRecoilState(locationGetFee)

  const [mainMedia, setMainMedia] = useState<{ url?: string; type?: string }>({})
  const [message, setMessage] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)
  const [isBuyNow, setIsBuyNow] = useState<boolean>(false)
  const [currentPreviewImage, setCurrentPreviewImage] = useState<string | undefined>("")
  const router = useRouter()
  const optionPrices = useMemo(() => {
    if (!isEmpty(product)) {
      const pricePolicies = product?.productSaleInfoView?.pricePolicyViews || []
      const listSkuSalePrices = map(product?.skus, "salePrice")
      const minSkuSalePrice = min(listSkuSalePrices || []) || 0
      const maxSkuSalePrice = max(listSkuSalePrices || []) || 0
      return [
        {
          values:
            pricePolicies?.length > 1
              ? map(pricePolicies || [], (item) => formatOriginCurrency(item?.salePrice)?.formattedAmount)
              : !isEmpty(pricePolicies)
                ? maxSkuSalePrice > Number(pricePolicies[0]?.salePrice)
                  ? [`${formatOriginCurrency(pricePolicies[0]?.salePrice)?.formattedAmount} - ${formatOriginCurrency(maxSkuSalePrice, true)?.formattedAmount}`]
                  : [formatOriginCurrency(pricePolicies[0]?.salePrice)?.formattedAmount]
                : [`${formatOriginCurrency(minSkuSalePrice)?.formattedAmount} - ${formatOriginCurrency(maxSkuSalePrice, true)?.formattedAmount}`],
          class: "text-md text-primary font-semibold text-base",
        },
        {
          values:
            pricePolicies?.length > 1
              ? map(pricePolicies || [], (item) => convertOriginToTargetCurrency(item?.salePrice)?.formattedAmount)
              : !isEmpty(pricePolicies)
                ? maxSkuSalePrice > Number(pricePolicies[0]?.salePrice)
                  ? [`${convertOriginToTargetCurrency(pricePolicies[0]?.salePrice, true)?.formattedAmount || ""} - ${convertOriginToTargetCurrency(maxSkuSalePrice)?.formattedAmount || ""}`]
                  : [convertOriginToTargetCurrency(pricePolicies[0]?.salePrice)?.formattedAmount || ""]
                : [`${convertOriginToTargetCurrency(minSkuSalePrice, true)?.formattedAmount || ""} - ${convertOriginToTargetCurrency(maxSkuSalePrice, true)?.formattedAmount || ""}`],
          class: "text-xs text-gray_600 font-normal",
        },
        {
          values: renderMinQuantity(map(pricePolicies || [], "minQuantity")),
          class: `text-xs text-gray_700 font-normal`,
        },
      ]
    }
    return []
  }, [convertOriginToTargetCurrency, formatOriginCurrency, product])

  const imageProducts: any = useMemo(() => {
    let images: { url: string; type: string }[] = []
    if (product?.mainVideo) {
      images.push({
        url: product?.mainVideo,
        type: "video",
      })
    }
    if (!isEmpty(product?.productImages)) {
      const newImages: any = product?.productImages?.map((item) => ({
        url: item,
        type: "image",
      }))
      images = concat(images, newImages)
    }
    if (!isEmpty(product?.skus)) {
      const newSkuImages: any = product?.skus?.map((item) => ({
        url: item?.image,
        type: "image",
      }))
      images = concat(images, newSkuImages)
    }
    return filter(uniqBy(images, "url"), (item) => !!item?.url)
  }, [product])

  useEffect(() => {
    if (!isEmpty(mainMedia) && mainMedia.type === "image") {
      setCurrentPreviewImage(mainMedia.url)
    }
  }, [mainMedia])

  const variantProperties: any = useMemo(() => {
    if (!isEmpty(product)) {
      let allVariants: any[] = []
      let allVariantsWithOid: any[] = []
      product?.skus?.forEach((iSku) => {
        if (!isEmpty(iSku?.variantProperties)) {
          const newVariantProperties: any = iSku?.variantProperties?.map((item) => ({
            ...item,
          }))
          const newVariantOid: any = iSku?.variantProperties?.map((item) => ({
            ...item,
            oid: iSku?.oid,
          }))
          allVariants = concat(allVariants, newVariantProperties)
          allVariantsWithOid = concat(allVariantsWithOid, newVariantOid)
        }
      })
      const allSkuWithVariants: any = !isEmpty(allVariantsWithOid) ? groupBy(allVariantsWithOid, "value") : {}
      const allVariantStringify = !isEmpty(allVariants) ? map(allVariants, (item: any) => JSON?.stringify(item)) : []
      const uniqueVariants = !isEmpty(allVariants) ? uniq(allVariantStringify) : []
      const uniqueArrObj = !isEmpty(uniqueVariants)
        ? map(uniqueVariants, (item, index) => ({
            ...JSON.parse(item),
            id: index + 1,
          }))
        : []
      const uniQueVariantWithOid = !isEmpty(uniqueArrObj)
        ? uniqueArrObj?.map((item) => ({
            ...item,
            oids: !isEmpty(allSkuWithVariants[item?.value])
              ? allSkuWithVariants[item?.value]?.filter((iFil: any) => iFil?.value === item?.value && iFil?.skuImageUrl === item?.skuImageUrl)?.map((iMap: any) => iMap?.oid)
              : [],
          }))
        : []
      return !isEmpty(uniQueVariantWithOid) ? groupBy(uniQueVariantWithOid, "name") : []
    }
    return []
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product])

  const addSkusToCart = async () => {
    const values: any = formRef.getFieldsValue()
    const totalQuantity = sumBy(values?.variants, "quantity")
    const newVariants: any[] = []
    if (totalQuantity > 0) {
      const selectedVariants: any = []
      const skuSelected: any = []
      const allSkus = product?.skus?.map((item: any) => ({
        oid: item?.oid,
        variants: !isEmpty(item?.variantProperties) ? map(item?.variantProperties, "value") : [],
      }))
      values?.variants?.forEach((item: any) => {
        const newItemVariants: any = []

        if (!isEmpty(item?.variants)) {
          item?.variants?.forEach((iVar: any) => {
            newItemVariants.push({ ...iVar, quantity: 0 })
            if (iVar?.quantity > 0) {
              selectedVariants.push({
                quantity: iVar?.quantity,
                variants: concat(item?.value, iVar?.value),
                oids: item?.oids,
              })
            }
          })
        } else if (item?.quantity > 0) {
          selectedVariants.push({
            quantity: item?.quantity,
            variants: [item?.value],
            oids: item?.oids,
          })
        }
        newVariants.push({ ...item, quantity: 0, variants: newItemVariants, totalPrice: 0 })
      })
      if (!isEmpty(allSkus)) {
        allSkus?.forEach((iSku) => {
          if (!isEmpty(selectedVariants)) {
            selectedVariants?.forEach((iSelectedVar: any) => {
              if (isEqual(iSku?.variants, iSelectedVar?.variants) && iSelectedVar?.oids?.includes(iSku?.oid)) {
                skuSelected.push({
                  skuId: iSku?.oid,
                  quantity: iSelectedVar?.quantity,
                })
              }
            })
          }
        })
      }

      if (!isEmpty(skuSelected)) {
        const payload = {
          itemId: product?.oid,
          skus: skuSelected,
        }
        setLoading(true)
        setMessage("")
        ProductApi.addToCart(payload)
          .then(async () => {
            // @ts-ignore: Add google analytics
            window["gtag"]("event", "add_to_cart", {
              platform: "mobile_web",
              data: JSON.stringify(payload),
            })
            await formRef.setFieldValue("variants", newVariants)
            if (isBuyNow) {
              router.push("/cart")
            } else {
              setMessage("Thêm sản phẩm vào giỏ thành công")
            }
          })
          .catch((error: any) => {
            if (error.response) {
              if (get(error, "response.data.title", "") === "invalid_quantity_of_product") {
                setMessage("Số lượng mua chưa tối thiểu là" + error.response?.data?.detail?.split(/'/)[1])
              } else if (get(error, "response.data.title", "") === "too_manny_sku_in_cart") {
                setMessage("Xin lỗi, giỏ hàng của bạn đã đạt đến giới hạn tối đa của 200 sản phẩm")
              } else setMessage(error.response?.data?.detail)
            }
          })
          .finally(() => {
            setLoading(false)
            setIsBuyNow(false)
            if (isBuyNow) {
              setOpenDrawer(false)
            }
          })
      }
    } else {
      setMessage("")
      setTimeout(() => {
        setMessage("Số lượng sản phẩm không thể bằng 0")
      }, 500)
    }
  }

  const imagesPreview = map(
    imageProducts.filter((item: any) => item.type === "image"),
    "url"
  )

  useEffect(() => {
    window.scrollTo(0, 0)
    // @ts-ignore: Add google analytics
    if (typeof window["gtag"] === "function") {
      // @ts-ignore: Add google analytics
      window["gtag"]("event", "view_item", {
        platform: "mobile_web",
        data: product.name,
      })
    }
  }, [product])

  const supplierRepresentativeName = useMemo(() => get(product, "merchant.supplierRepresentative.name"), [product])

  return (
    <Image.PreviewGroup
      items={imagesPreview}
      preview={{
        movable: false,
        onChange: (current) => {
          setCurrentPreviewImage(imagesPreview[current])
        },
        current: currentPreviewImage ? imagesPreview.indexOf(currentPreviewImage) : 0,
      }}
    >
      <Form form={formRef}>
        <div
          id="detail-product"
          className={classNames({
            "overflow-hidden h-screen": openModalSelectAddress,
          })}
        >
          <div className="bg-white">
            <div className="container m-auto">
              <Message content={message} />
              <HeaderAction product={product} />
              <Row>
                <Col sm={24} md={12} lg={11}>
                  <div className="relative">
                    <MediaProduct imageProducts={imageProducts} mainMedia={mainMedia} setMainMedia={setMainMedia} setOpenDrawer={setOpenDrawer} />
                  </div>
                </Col>
                <Col sm={24} md={12} lg={13}>
                  <div className="py-2 md:px-4 lg:pl-8">
                    <div className="mt-2 md:mt-0 hidden md:block">
                      <ProductRateInfo product={product} />
                    </div>
                    <ProductInfo product={product} optionPrices={optionPrices} />
                    <div className="my-2 px-2">
                      <ProductAnalytic product={product} />
                    </div>
                    <div className="mt-2 md:hidden block">
                      <ProductRateInfo product={product} />
                    </div>
                    <div className="px-2 pb-2 md:hidden">
                      {!isNil(supplierRepresentativeName) && (
                        <>
                          <Divider className="mb-2 mt-0 bg-neutral_300" />
                          <div className="text-xs text-gray_700">
                            Tinh chọn bởi:{" "}
                            <span
                              className="font-medium ml-1 text-gray_900"
                              onClick={() => {
                                window.open(get(product, "merchant.supplierRepresentative.detailUrl"), "_blank")
                              }}
                            >
                              {supplierRepresentativeName}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                    <div className="px-3 pb-5 hidden md:block">
                      <ProductAttributes setMessage={setMessage} variantProperties={variantProperties} formRef={formRef} product={product} setMainMedia={setMainMedia} />
                      <Button loading={loading} onClick={addSkusToCart} className="py-2.5 md:w-full lg:w-auto px-3 mt-5 text-sm bg-orange_800 text-white border-none rounded h-auto">
                        Thêm vào giỏ hàng
                      </Button>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </div>
          <div className="container m-auto">
            <div className="py-2 mt-2">
              <ProductSameSupplier product={product} />
            </div>
            <div className="product_detail_description bg-white my-2 pb-4 rounded-xl">
              <div className="text-sm text-gray_900 font-medium p-2">Thông tin chi tiết</div>
              <div dangerouslySetInnerHTML={{ __html: product?.description || "" }} className="text-center justify-center overflow-x-hidden" />
            </div>
          </div>
          <div className="md:hidden">
            <FooterAction openChooseProperties={setOpenDrawer} setIsBuyNow={setIsBuyNow} />
          </div>
          <Drawer
            height={"85%"}
            title={
              <div className="flex items-center relative">
                <div className="flex-1 flex items-center">
                  {!isEmpty(mainMedia) ? (
                    <div className="w-[64px] h-[64px] rounded overflow-hidden relative aspect-square">
                      {mainMedia?.type === "image" && <Image height="100%" width="100%" className="object-contain rounded" preview={true} src={mainMedia?.url} />}
                      {mainMedia?.type === "video" && !isEmpty(product?.productImages) && (
                        <Image height="100%" width="100%" className="object-contain rounded" preview={true} src={product?.productImages[0]} />
                      )}
                    </div>
                  ) : (
                    <Skeleton.Image className="w-full h-full aspect-square" />
                  )}

                  <div className="product_prices ml-4 flex-1">
                    {!isEmpty(optionPrices) &&
                      optionPrices?.map((item: any, index: number) => (
                        <div key={index} className="grid grid-cols-3 gap-1 items-center ">
                          {!isEmpty(item?.values) &&
                            item?.values?.map((iSmall: any, iIndex: number) => (
                              <div key={iIndex} className={`${item?.values?.length > 1 ? "col-span-1" : "col-span-3"} ${item?.class}`}>
                                {index === optionPrices.length - 1 ? item?.values.length > 1 ? <>≥{iSmall}</> : <>≥{iSmall} sản phẩm</> : iSmall}
                              </div>
                            ))}
                        </div>
                      ))}
                  </div>
                </div>
                <div className="absolute ml-3 top-0 right-0 cursor-pointer" onClick={() => setOpenDrawer(false)}>
                  <FontAwesomeIcon icon={faXmarkLarge} style={{ color: "#7D7E7E" }} size="sm" />
                </div>
              </div>
            }
            footer={
              <>
                <div className={"bg-gray_50 h-2 w-svw -translate-x-4"}></div>
                <Form.Item noStyle shouldUpdate={(pre, next) => pre.variants !== next.variants}>
                  {({ getFieldValue }) => {
                    const variants = getFieldValue("variants")
                    return <PreviewFee setOpenModalSelectAddress={setOpenModalSelectAddress} product={product} variants={variants} isLogin={!isEmpty(userLogged)} formRef={formRef} />
                  }}
                </Form.Item>
                <Button loading={loading} onClick={addSkusToCart} className="w-full p-2.5 text-sm bg-orange_800 text-white border-none rounded-lg h-auto">
                  Thêm vào giỏ hàng
                </Button>
              </>
            }
            classNames={{ body: "p-2 ", header: "border-none p-2 ", footer: "border-none bg-white  p-4 pt-0 h-fit" }}
            className="rounded-t-xl overflow-hidden"
            placement="bottom"
            closable={false}
            maskClosable={true}
            onClose={() => {
              setOpenDrawer(false)
            }}
            open={openDrawer && !openModalSelectAddress}
          >
            <ProductAttributes setMessage={setMessage} variantProperties={variantProperties} formRef={formRef} product={product} setMainMedia={setMainMedia} />
          </Drawer>
          <Drawer
            rootClassName={drawerStyle}
            className={"drawer-select-address-book "}
            title={
              <div className={"text-center relative"}>
                Chọn địa chỉ nhận hàng <span className={"text-green_400 font-normal"}>(tại Việt Nam)</span>
                <FontAwesomeIcon onClick={() => setOpenModalSelectAddress(false)} className={"absolute top-[5px] right-[10px] text-gray_2_400"} icon={faClose} />
              </div>
            }
            closeIcon={null}
            classNames={{ header: "p-4", body: "px-4 pb-4" }}
            open={openModalSelectAddress}
            placement={"bottom"}
            height={"auto"}
            onClose={() => setOpenModalSelectAddress(false)}
          >
            <SelectAddressBook onCancel={() => setOpenModalSelectAddress(false)} setLocation={setLocation} defaultLocation={location?.locationDefault} addressBookList={location?.listAddressVN} />
          </Drawer>
        </div>
      </Form>
    </Image.PreviewGroup>
  )
}
