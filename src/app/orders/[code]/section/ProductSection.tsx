import { IEProductBlock } from "./block/IEProductBlock"
import { Divider } from "antd"
import { isEmpty, sumBy } from "lodash"
import { ProductBlock } from "@app/orders/[code]/section/block/ProductBlock"
import { useCurrency } from "@/hook/currency"
import { IMarketplace } from "@/type/Order"

interface IProps {
  orderItems: any[]
  status: any
  formatOriginCurrency: any
  convertOriginToTargetCurrency: any
  IEOrder?: boolean
  order?: any
  marketplace?: IMarketplace
  checkService?: boolean
}
export const ProductSection = (props: IProps) => {
  // console.log("props?.order", props?.order)
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  return (
    <div className={"bg-white w-full p-2"}>
      <div className={"flex gap-1 text-sm font-medium items-center mb-2"}>
        {/* <p className={"text-gray_900 m-0 flex items-center"}>
          Nhà cung cấp:
          <span className="font-normal ml-2">
            {" "}
            {isChinese(props?.order?.supplier as string) ? `${props?.order?.supplier} (${props?.order?.supplierTranslated})` : `Người bán từ ${props.marketplace?.name}`}
          </span>
        </p> */}
      </div>
      <div className={"flex gap-1 text-sm font-medium items-center"}>
        <p className={"text-gray_900 m-0 "}>Sản phẩm</p>
      </div>

      <div className={"mt-4 w-full flex flex-col gap-3"}>
        {!isEmpty(props?.orderItems) &&
          props?.orderItems?.map((orderItem, i) => {
            if (!props.IEOrder)
              return (
                <ProductBlock
                  key={i}
                  orderItem={orderItem}
                  status={props?.status}
                  formatOriginCurrency={props?.formatOriginCurrency}
                  convertOriginToTargetCurrency={props?.convertOriginToTargetCurrency}
                />
              )
            return (
              <>
                <IEProductBlock
                  key={i}
                  orderItem={orderItem}
                  status={props?.status}
                  formatOriginCurrency={props?.formatOriginCurrency}
                  convertOriginToTargetCurrency={props?.convertOriginToTargetCurrency}
                  marketplace={props.marketplace}
                  checkService={props?.checkService}
                />
              </>
            )
          })}
        {props?.IEOrder && (
          <>
            <Divider className="my-2 border-dashed" />
            <div className="flex justify-end gap-x-1 items-center">
              <span className="text-sm text-gray_900">Tổng tiền hàng:</span>
              <div>
                <span className="text-base text-primary font-bold">
                  {
                    formatOriginCurrency(sumBy(props?.orderItems, (item) => (item?.exchangedActualPrice != null ? item?.exchangedActualPrice : item?.wholeSalePriceOrigin) * item?.purchasedQuantity))
                      ?.formattedAmount
                  }
                </span>
                <span className="ml-1 text-xs text-gray_600">
                  {
                    convertOriginToTargetCurrency(
                      sumBy(props?.orderItems, (item) => (item?.exchangedActualPrice != null ? item?.exchangedActualPrice : item?.wholeSalePriceOrigin) * item?.purchasedQuantity)
                    )?.formattedAmount
                  }
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
