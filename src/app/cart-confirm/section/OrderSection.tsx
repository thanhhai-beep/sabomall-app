"use client"

import { OrderItem } from "./OrderItem"
import { find, map } from "lodash"
import { useEffect } from "react"
import { useTranslateMutation } from "@/hook/useTranslate"
import { IOrder } from "@/type/Order"
import { ITenant } from "@/type/Tenant"

export const Orders = ({
  orders,
  refStep2,
  refStep3,
  updateOrder,
  tenantConfig,
}: {
  refStep2: any
  refStep3: any
  orders: IOrder
  disabledService: boolean
  updateOrder?: any
  tenantConfig: ITenant
}) => {
  const { mutate: onTranslate, data: dataSupplier } = useTranslateMutation()

  useEffect(() => {
    if (orders?.orderViews) {
      const suppliers = map(orders?.orderViews, (item) => ({
        supplier: item.supplier || "",
        supplierId: item.supplierId || "",
      }))
      onTranslate({ data: suppliers })
    }
  }, [onTranslate, orders])

  const newOrderViews = map(orders?.orderViews, (order) => ({
    ...order,
    supplierTranslated: find(dataSupplier, (s) => s.supplier === order?.supplier)?.translated,
  }))

  return (
    <div className="flex flex-col gap-2">
      {newOrderViews.map((e, i) => {
        return (
          <OrderItem
            refObj={
              i === 0
                ? {
                    refStep2: refStep2,
                    refStep3: refStep3,
                  }
                : {
                    refStep2: null,
                    refStep3: null,
                  }
            }
            tenantConfig={tenantConfig}
            updateOrder={updateOrder}
            order={e}
            key={e.id}
          />
        )
      })}
    </div>
  )
}
