import { OrderTabs } from "../../container/style"
import { ClaimSection } from "../section/ClaimSection"
import { InformationSection } from "../section/InformationSection"
import { LoadingClaim } from "../section/LoadingClaim"
import LogisticsInformation from "../section/LogisticsInformation"
import { TransactionSection } from "../section/transactionSection"
import { UtxnkAndM1Section } from "../section/UtxnkAndM1Section"
import { Badge, TabsProps } from "antd"
import classNames from "classnames"
import { find, isEmpty } from "lodash"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { LoadingSection } from "@app/orders/[code]/section/LoadingSection"
import { TitlePage } from "@component/TitlePage"
import { faAngleLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetListAddress } from "@hook/useAddress"
import { useGetClaimOrder, useGetDetailOrderM1, useGetDetailOrderM1Items, useGetDetailOrderM26, useGetDetailOrderNewM26, useGetTransactionHistoryOrder } from "@hook/useOrder"
import CommentList from "@/component/Comment/CommentList"
import { useCustomer } from "@/hook/draft-order/useCustomer"
import useQueryParams from "@/hook/useQueryParams"

export const OrderDetailContainer = () => {
  const router = useRouter()
  const code = useParams()?.code as string
  const searchParams = useSearchParams()
  const { setQueryParams } = useQueryParams<{
    tab?: string
  }>()
  const status = useMemo(() => searchParams.get("status") || "", [searchParams])
  const isM26Order = useMemo(() => ["NEW", "CANCELED"].includes(status || ""), [status])

  const [orderDetail, setOrderDetail] = useState<any>()
  const [orderItems, setOrderItems] = useState<any>()
  const [address, setAddress] = useState<any>()
  const [totalRefund, setTotalRefund] = useState<any>()

  const { data: detailOrderM26Response, isLoading: loadingM26 } = useGetDetailOrderNewM26(code || "", !!code && code !== "" && isM26Order && searchParams.get("eiOrder") === "false")
  const { data: detailOrderUtxnk, isLoading: loadingUtxnk, refetch: refetchOrder } = useGetDetailOrderM26(code || "", !!code && code !== "" && isM26Order && searchParams.get("eiOrder") === "true")

  const { data: addressesResponse } = useGetListAddress(isM26Order)

  const { data: detailOrderM1Response, isLoading: loadingM1 } = useGetDetailOrderM1(code || "", !!code && code !== "" && !isM26Order)
  const { data: detailOrderM1ItemsResponse } = useGetDetailOrderM1Items(code || "", !!code && code !== "" && !isM26Order)
  const { data: dataClaim, isLoading: loadingClaim } = useGetClaimOrder(code, { page: 0, size: 10000, sort: "createdAt:desc" })

  const { customer } = useCustomer()
  const { data: dataTransaction, isLoading: loadingTransaction } = useGetTransactionHistoryOrder({ code, walletCode: find(customer, { currency: "CNH" })?.code || "" }, !isEmpty(customer) && !!code)

  const commentsRef = useRef<any>(null)

  // useEffect(() => {
  //   if ((!isEmpty(errorM26) && (errorM26 as any)?.response?.status === 404) || (!isEmpty(errorM1) && (errorM1 as any)?.response?.status === 404)) {
  //     window.location.href = "/not-found"
  //   }
  // }, [errorM26, errorM1])

  useEffect(() => {
    if (isM26Order) {
      if (searchParams.get("eiOrder") === "true") {
        setOrderDetail(detailOrderUtxnk?.data)
        setOrderItems(detailOrderUtxnk?.data?.orderItems)
        const shippingAddress = find(addressesResponse?.data, { id: Number(detailOrderUtxnk?.data?.addressId) })
        setAddress(shippingAddress)
      } else {
        setOrderDetail(detailOrderM26Response?.data)
        setOrderItems(detailOrderM26Response?.data?.orderItems)
        const shippingAddress = find(addressesResponse?.data, { id: Number(detailOrderM26Response?.data?.orderViews[0].addressId) })
        setAddress(shippingAddress)
      }
    }
  }, [isM26Order, detailOrderM26Response, addressesResponse, detailOrderUtxnk, searchParams])

  useEffect(() => {
    if (!isM26Order) {
      const detailOrderM1 = detailOrderM1Response?.data
      const orderDetailMappingM1ToM26 = {
        code: detailOrderM1?.code,
        depositOnDemand: detailOrderM1?.emdPercent,
        status: detailOrderM1?.status,
        createdAt: detailOrderM1?.createdAt,
        services: detailOrderM1?.services?.map((el: any) => el?.code),
        exchangedTotalValue: detailOrderM1?.exchangedTotalValue,
        exchangedMerchantShippingCost: detailOrderM1?.exchangedMerchantShippingCost,
        grandTotal: detailOrderM1?.grandTotal,
        totalCoupon: detailOrderM1?.totalCoupon,
        totalPaid: detailOrderM1?.totalPaid,
        totalUnpaid: detailOrderM1?.totalUnpaid,
        remark: detailOrderM1?.remark,
        totalRefund: detailOrderM1?.totalRefund,
        marketplace: detailOrderM1?.marketplace,
        volumetric: detailOrderM1?.volumetric,
        actualWeight: detailOrderM1?.actualWeight,
      }

      const customOrderItems = detailOrderM1ItemsResponse?.data?.map((item: any) => ({
        ...item,
        id: item.id,
        skuId: item.skuId,
        quantity: item.quantity,
        image: item.variantImage ?? item?.productImage,
        msrp: item.exchangedOriginalPrice,
        price: item.exchangedSalePrice,
        supplier: item.supplier,
        supplierId: item.supplierId,
        originalPrice: item.originalPrice,
        exchangedOriginalPrice: item.exchangedOriginalPrice,
        attributes: item.variantProperties,
        originalName: item.originalName,
        name: item.name,
        originalId: item.originalId,
        purchasedQuantity: item.purchasedQuantity,
        code: item.code,
        exchangedTotalAmount: item?.exchangedTotalAmount,
        wholeSalePriceOrigin: item?.originalPrice,
        priceOrigin: item?.salePrice,
        exchangedActualPrice: item?.exchangedActualPrice,
      }))
      setOrderItems(customOrderItems)
      setOrderDetail(orderDetailMappingM1ToM26)
      setAddress(detailOrderM1?.address)
      setTotalRefund(dataClaim?.data?.reduce((acc: any, curr: any) => acc + curr?.totalRefund, 0))
    }
  }, [isM26Order, detailOrderM1Response, addressesResponse, detailOrderM1ItemsResponse, dataClaim])

  const renderLabel = (title: string, count?: any) => (
    <div className={"text-[#B1B1B1] h-6 flex items-center gap-1 text-xs leading-[16px]"}>
      {`${title} `} {Number(count) > 0 && <Badge style={{ minWidth: "1.25rem", backgroundColor: "#B1B1B1" }} className="mr-1 z-[900]" overflowCount={9999} count={count} />}
    </div>
  )

  const items: TabsProps["items"] = [
    {
      key: "info",
      label: renderLabel("Thông tin đặt hàng"),
      children: (
        <>
          {loadingM26 || loadingM1 || loadingUtxnk ? (
            <LoadingSection />
          ) : (
            <>
              {searchParams.get("eiOrder") === "true" || !isM26Order ? (
                <UtxnkAndM1Section address={address} orderDetail={orderDetail} orderItems={orderItems} status={status} totalRefund={totalRefund} refetchOrder={refetchOrder} />
              ) : (
                <InformationSection orderCode={code} address={address} orderDetail={orderDetail} status={status} totalRefund={totalRefund} />
              )}
            </>
          )}
        </>
      ),
    },
    {
      key: "tracking",
      label: renderLabel("Vận chuyển"),
      children: (
        <>
          {/* <OrderTracking code={code} /> */}
          <LogisticsInformation code={code} />
        </>
      ),
    },
    {
      key: "connect",
      label: renderLabel("Trao đổi trên đơn"),
      children: (
        <div className={classNames("w-full bg-white")} ref={commentsRef}>
          <CommentList />
        </div>
      ),
    },
    {
      key: "claim",
      label: renderLabel("Khiếu nại", dataClaim?.data?.length || 0),
      children: <>{loadingClaim || loadingM26 ? <LoadingClaim /> : <ClaimSection listClaim={dataClaim?.data || []} code={code} orderDetail={orderDetail} />}</>,
    },
    {
      key: "transaction",
      label: renderLabel("Giao dịch", dataTransaction?.data?.length || 0),
      children: <>{loadingTransaction || loadingM26 ? <LoadingClaim /> : <TransactionSection listTransaction={dataTransaction?.data || []} code={code} />}</>,
    },
  ]

  const filterTabItems = useCallback(
    (items: TabsProps["items"]) => {
      if (["CANCELED", "NEW"].includes(orderDetail?.status || searchParams.get("status") || status)) {
        const tabItems = orderDetail?.eiOrder ? ["tracking", "connect", "claim", "transaction"] : ["connect", "claim", "transaction"]
        return items?.filter((item) => !tabItems.includes(item.key))
      } else return items
    },
    [orderDetail, searchParams, status]
  )

  return (
    <div className="flex flex-col h-full w-screen bg-[#f6f6f6] min-h-screen">
      <TitlePage title={"Chi tiết đơn hàng"} leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-gray_900 font-light"} onClick={() => router.back()} />} />
      {/* {get(orderDetail, "eiOrder", false) ? (
        <div className={"mt-[100px] text-center gap-2 mb-[124px]"}>Tính năng đang phát triển, vui lòng quay lại sau</div>
      ) : ( */}
      <div className="relative mt-[40px]">
        <OrderTabs
          className="bg-gray_50"
          tabBarStyle={{ marginBottom: 0, height: "48px", position: "sticky", top: "40px", backgroundColor: "#f6f6f6", zIndex: "1000" }}
          activeKey={searchParams?.get("tab") || "info"}
          items={filterTabItems(items)}
          onChange={(key) => {
            setQueryParams({ tab: key })
            if (key === "connect") {
              commentsRef.current?.scrollIntoView({ block: "end" })
            }
          }}
        />
      </div>
      {/* )} */}
    </div>
  )
}
