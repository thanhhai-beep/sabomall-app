import { useMessageNotification } from "../useMessageNotification"
import { isArray, sumBy } from "lodash"
import { useCallback, useEffect, useMemo, useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { AddressApi } from "@/api/Client/AddressApi"
import { DraftApi } from "@/api/Client/DraftApi"
import { TenantApi } from "@/api/Client/TenantApi"
import { AddressView } from "@/type/Address"
import { DraftOrderCommand, ICreateOrderParams, IOrder, IOrderUpdateParams } from "@/type/Order"
import { ITenant } from "@/type/Tenant"
import { findLocationWithLevel } from "@/util/Common"
import { getCookie } from "@/util/Cookie"

export const useDraftOrderList = ({ orderCodes }: { orderCodes: any }) => {
  const [orders, setOrders] = useState<IOrder>()
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const [tenant, setTenant] = useState<ITenant>()
  const [paymentMethod, setPaymentMethod] = useState("sabomall")
  const { setMessage } = useMessageNotification()

  const getOrder = useCallback(async () => {
    setIsLoading(true)
    try {
      const { data: orders } = await DraftApi.getDraftOrders(orderCodes)
      const { data: addresses } = await AddressApi.getListAddresses()
      const address = addresses.find((e) => e.id.toString() === orders.orderViews[0].addressId?.toString())
      const countryCode = findLocationWithLevel(address?.location, "parent", "COUNTRY")
      const updateOrder: IOrderUpdateParams[] = orders.orderViews.map((e) => {
        return {
          addressId: parseInt(e.addressId ?? ""),
          depositOnDemand: countryCode === "CN" ? 100 : e.depositOnDemand ? e.depositOnDemand : 100,
          code: e.code,
          couponCode: e.couponCode || null,
          remark: e.remark || null,
          services: [...e.services.filter((e) => e !== "standard_shipping" && e !== "domestic_shipping"), ...[countryCode === "CN" ? "domestic_shipping" : "standard_shipping"]],
        }
      })
      const { data } = await DraftApi.updateDraftOrders(updateOrder ?? [])
      setOrders(data)
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }, [orderCodes])

  const totalPayment = useMemo(() => {
    if (isArray(orders?.orderViews) && orders?.orderViews.length <= 0) return 0
    return sumBy(orders?.orderViews, (order) => ((order?.depositOnDemand ? order?.depositOnDemand : 0) / 100) * (order.totalValue + order.merchantShippingCost))
  }, [orders])

  useEffect(() => {
    getOrder()
  }, [getOrder])

  const getTenant = useCallback(async () => {
    try {
      const { data: tenant } = await TenantApi.getTenantsCurrent()
      setTenant(tenant)
    } catch (error) {
      throw new Error("Error")
    }
  }, [])

  useEffect(() => {
    getTenant()
  }, [getTenant])

  const mutation = useMutation({
    mutationKey: ["update-draft-order"],
    mutationFn: async (payload: IOrderUpdateParams[]) => {
      return DraftApi.updateDraftOrders(payload)
    },
    onError(error: any) {
      // console.log(error.response?.data)
      if (error.response.data.status !== 500) {
        switch (error.response?.data?.title) {
          case "warehouse_location_not_mapped":
            setMessage("Địa chỉ nhận hàng chưa hỗ trợ")
            break
          case "skus_invalid":
            setMessage("Số lượng phân loại sản phẩm được chọn mua không vượt quá 50 mỗi shop")
            break
          case "quantity_product_ineligible":
            setMessage("Số lượng sản phẩm chưa đạt số lượng tối thiểu")
            break
          default:
            setMessage(error.response?.data?.title)
        }
      }
    },
    onSuccess() {
      getOrder()
    },
  })

  const mutationCreateOrder = useMutation({
    mutationKey: ["creat-order"],
    mutationFn: async (payload: ICreateOrderParams[]) => {
      return DraftApi.createOrders(payload)
    },
    onError(error: any) {
      // console.log(error.response?.data)
      if (error.response.data.status !== 500) {
        switch (error.response?.data?.title) {
          case "warehouse_location_not_mapped":
            setMessage("Địa chỉ nhận hàng chưa hỗ trợ")
            break
          case "skus_invalid":
            setMessage("Số lượng phân loại sản phẩm được chọn mua không vượt quá 50 mỗi shop")
            break
          case "quantity_product_ineligible":
            setMessage("Số lượng sản phẩm chưa đạt số lượng tối thiểu")
            break
          default:
            setMessage(error.response?.data?.title)
        }
      }
    },
    onSuccess(data) {
      window.location.replace(`/cart-payment?orderCodes=${data.data?.map((e: any) => e.code).toString()}&paymentMethod=${paymentMethod}`)
    },
  })

  const updateOrder = ({
    address,
    services,
    depositOnDemand,
    code,
    couponCode,
    remark,
    type,
  }: {
    address?: AddressView
    services?: string[]
    depositOnDemand?: number
    code?: string
    couponCode?: string
    remark?: string
    type?: "deposit" | "service" | "transport" | "coupon" | "remark" | undefined
  }) => {
    const countryCode = findLocationWithLevel(address?.location, "parent", "COUNTRY")
    let updateOrder: any
    if (type === "transport") {
      updateOrder = orders?.orderViews.map((e) => ({
        addressId: (address?.id as number) ?? parseInt(e.addressId),
        code: e.code,
        depositOnDemand: countryCode === "CN" ? 100 : e.code === code && depositOnDemand ? depositOnDemand : e.depositOnDemand,
        services: countryCode === "CN" ? ["domestic_shipping"] : ["standard_shipping"],
      }))
    } else if (type === "deposit") {
      updateOrder = orders?.orderViews.map((e) => {
        return {
          ...e,
          depositOnDemand,
        }
      })
    } else if (type === "coupon") {
      updateOrder = orders?.orderViews.map((e) => {
        return {
          ...e,
          couponCode,
        }
      })
    } else if (type === "remark") {
      updateOrder = orders?.orderViews.map((e) => {
        return {
          ...e,
          remark,
        }
      })
    } else {
      updateOrder = orders?.orderViews.map((e) => {
        let s = e.code === code && services ? services : e.services
        s = s.filter((i) => i != "domestic_shipping" && "standard_shipping")
        return {
          ...e,
          addressId: (address?.id as number) ?? parseInt(e.addressId),
          code: e.code,
          services: countryCode === "CN" ? ["domestic_shipping"] : [...s, "standard_shipping"],
        }
      })
    }
    mutation.mutate(updateOrder)
  }

  const createOrder = () => {
    const createOrder: any = orders?.orderViews.map((e) => {
      return {
        addressId: Number(e.addressId),
        depositOnDemand: e.depositOnDemand,
        code: e.code,
        services: e.services,
        skus: e.orderItems.map((e) => e.sku),
        remark: e.remark || "",
        affiliate: {
          atAffId: getCookie("_aff_sid") || "",
          utmSource: getCookie("_aff_network") || "",
          utmCampaign: getCookie("_aff_utm_campaign") || "",
        },
      }
    })
    // @ts-ignore: Add google analytics
    window["gtag"]("event", "checkout", {
      platform: "web",
      data: JSON.stringify(createOrder),
    })
    mutationCreateOrder.mutate(createOrder)
  }

  return {
    isLoading,
    orders,
    tenant,
    updateOrder,
    loadingUpdate: mutation.isPending,
    totalPayment,
    loadingCreateOrder: mutationCreateOrder.isPending,
    createOrder,
    paymentMethod,
    setPaymentMethod,
  }
}

export const useCreateDraftOrder = (successCallback?: any) => {
  return useMutation({
    mutationKey: ["creat-draft-order"],
    mutationFn: async (payload: DraftOrderCommand) => {
      return DraftApi.createDraftOrder(payload)
    },
    onError() {},
    onSuccess(data) {
      successCallback && successCallback(data)
    },
  })
}
