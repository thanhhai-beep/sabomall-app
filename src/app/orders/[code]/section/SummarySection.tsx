import SumaryBlock from "./block/SumaryBlockM1"
import { isEmpty } from "lodash"
import { useParams } from "next/navigation"
import { useMemo } from "react"
import { useGetDetailOrderM1Fees, useGetOrderCoupons } from "@hook/useOrder"

interface IProps {
  orderDetail: any
  orderItems: any[]
  status: string
}

export const SummarySection = (props: IProps) => {
  const { orderDetail, orderItems, status } = props
  // const [modal, setModal] = useState<string | null>(null)

  const code = useParams()?.code as string
  const { data: detailOrderM1FeesResponse } = useGetDetailOrderM1Fees(code || "", !!code && code !== "")
  const orderFees = detailOrderM1FeesResponse?.data

  const fees = useMemo(() => {
    if (!isEmpty(orderDetail)) {
      const feesM1 = orderFees && orderFees ? JSON.parse(JSON.stringify(orderFees)) : []
      return feesM1
    }
    return []
  }, [orderDetail, orderFees])

  const orderCouponsQuery = useGetOrderCoupons({ code })
  const coupons = useMemo(() => orderCouponsQuery.data?.data || [], [orderCouponsQuery.data])

  return <SumaryBlock fees={fees} orderDetail={orderDetail} status={status} coupons={coupons} orderItems={orderItems} />
}
