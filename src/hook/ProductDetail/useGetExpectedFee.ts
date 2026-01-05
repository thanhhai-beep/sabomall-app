import { filter, find, forEach, isEmpty, map, reduce, some, sumBy } from "lodash"
import { useMemo } from "react"
import { useGetProductWeightQueries } from "@hook/ProductDetail/useGetProductWeightQueries"
import { useGetShippingFeeQuery } from "@hook/ProductDetail/useGetShippingFee"
import { useGetConfigLocation, useGetListAddress } from "@hook/useAddress"
import { AddressView } from "@type/Address"
import { LocationCode } from "@type/Order"
import { IProductDetail } from "@type/ProductDetail"
import { findLocation } from "@util/Common"

type TArgs = {
  paramsDelivery: any
  isLogin?: boolean
  location: any
  product?: IProductDetail
}

type TAddressDefault = {
  address: string
  location: string
  detail: string
}

export const useGetExpectedFee = ({ product, paramsDelivery, isLogin, location }: TArgs) => {
  const { data: listAddress, isFetching: isFetchingAddress, isFetched } = useGetListAddress(isLogin)

  const listAddressVN = useMemo(() => {
    const shippingUnit: AddressView[] = []
    forEach(listAddress?.data, (address) => {
      const location = findLocation(address?.location)

      if (location === LocationCode.VN) {
        shippingUnit.push(address)
      }
    })
    return shippingUnit
  }, [listAddress])

  const defaultAddressVN = find(listAddressVN, ["defaultAddress", true])

  const { data: configLocation, isFetching: isFetchingConfigLocation } = useGetConfigLocation(!isLogin || (isEmpty(listAddressVN) && isFetched))

  const locationDefault = useMemo(
    () => (!isEmpty(listAddressVN) ? (defaultAddressVN ? defaultAddressVN : listAddressVN?.[0]) : (JSON.parse(configLocation?.m1DefaultAddress || "{}")?.[0] as TAddressDefault)),
    [listAddressVN, defaultAddressVN, configLocation]
  )

  const skuProperties = useMemo(() => {
    return filter(paramsDelivery, (item) => item.quantity > 0).reduce((acc, item) => {
      return item?.variants.length === 0
        ? [
            ...acc,
            {
              price: item?.price,
              categoryId: product?.categoryId,
              quantity: item?.quantity,
              specId: item?.specId,
            },
          ]
        : [
            ...acc,
            ...map(item?.variants, (variant) => {
              const { specId, quantity, price } = variant
              return {
                categoryId: product?.categoryId,
                price: price,
                specId,
                quantity,
              }
            }),
          ]
    }, [])
  }, [product?.categoryId, paramsDelivery])

  const totalQuantity = useMemo(() => sumBy(paramsDelivery, "quantity") || 0, [paramsDelivery])
  const defaultParams = useMemo(() => {
    if (totalQuantity !== 0) return null
    const firstSku = product?.skus?.map((item: any) => ({
      specId: item?.specId,
      salePrice: item?.salePrice ? item?.salePrice : product?.productSaleInfoView?.pricePolicyViews[0]?.salePrice,
    }))?.[0]
    return [
      {
        price: firstSku?.salePrice,
        categoryId: product?.categoryId,
        quantity: 1,
        specId: firstSku?.specId,
      },
    ]
  }, [product, totalQuantity])

  const totalPrice = defaultParams?.[0]?.price || sumBy(paramsDelivery, "totalPrice") || 0

  const payloadGetWeight = filter(!defaultParams ? skuProperties : defaultParams, (item) => item.quantity > 0)

  const resultsGetWeight = useGetProductWeightQueries({ params: payloadGetWeight, enabled: payloadGetWeight.length > 0 })

  const isFetchingWeight = some(resultsGetWeight, (result) => result.isFetching)

  const skuWeight = reduce(
    resultsGetWeight,
    (arr: any, result: any) => {
      return [...arr, result.data]
    },
    []
  )

  const payloadGetFee = useMemo(() => {
    if (!isEmpty(listAddressVN))
      return {
        skus: [
          ...map(payloadGetWeight, (item, index) => {
            return {
              weight: skuWeight[index]?.net_weight,
              price: item.price,
              quantity: item.quantity,
              volumetric: null,
            }
          }),
        ],
        categoryId: product?.categoryId,
        totalValue: totalPrice,
        addressId: location?.locationDefault?.id,
      }
    return {
      skus: [
        ...map(payloadGetWeight, (item, index) => {
          return {
            weight: skuWeight[index]?.net_weight,
            price: item.price,
            quantity: item.quantity,
            volumetric: null,
          }
        }),
      ],
      categoryId: product?.categoryId,
      totalValue: totalPrice,
      location: location?.locationDefault?.location,
    }
  }, [listAddressVN, location, skuWeight, payloadGetWeight, product?.categoryId, totalPrice])

  const { data: dataGetFee, isFetching: isFetchingShippingFee } = useGetShippingFeeQuery({
    payload: payloadGetFee,
    enabled: !isEmpty(payloadGetFee.skus) && !!(payloadGetFee?.location || payloadGetFee?.addressId),
  })

  const isFetchingFee = isFetchingShippingFee || isFetchingWeight
  return {
    isFetchingFee,
    isFetchingAddress: isLogin && isFetchingAddress,
    listAddressVN,
    listAddess: !isEmpty(listAddressVN) ? listAddressVN : (JSON.parse(configLocation?.m1DefaultAddress || "{}") as TAddressDefault[]),
    dataGetFee,
    locationDefault,
    isFetchingConfigLocation,
  }
}
