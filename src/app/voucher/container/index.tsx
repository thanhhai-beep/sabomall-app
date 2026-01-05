"use client"

import BottomSection from "../section/BottomSection"
import SearchBox from "../section/SearchBox"
import VoucherList from "../section/VoucherList"
import { Divider, Modal, Spin } from "antd"
import classNames from "classnames"
import dayjs from "dayjs"
import { filter, get, isEmpty, isNil, map, sortBy } from "lodash"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Header } from "@component/Header"
import { DraftApi } from "@/api/Client/DraftApi"
import { Button } from "@/component/DesignSystem/Basic"
import { useCheckCoupon } from "@/hook/draft-order/useCheckCoupon"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useGetListCoupon } from "@/hook/voucher/useGetListCoupon"
import { TCouponCode } from "@/type/Coupon"
import { IOrder } from "@/type/Order"
import { compareBetween } from "@/util/help"

export const VoucherPageContainer = () => {
  const searchParams = useSearchParams()
  const [affixed, setAffixed] = useState(false)
  const [listCoupon, setListCoupon] = useState<TCouponCode[]>([])
  const [coupon, setCoupon] = useState("")
  const [orders, setOrders] = useState<IOrder>({} as IOrder)
  const [isOpenError, setIsOpenError] = useState(false)
  const { setMessage } = useMessageNotification()
  const { data, isLoading: isLoadingListCp } = useGetListCoupon()
  const { mutate: onCheckCoupon, isPending: isPendingCheckCoupon } = useCheckCoupon()
  const [isLoadingUpdateOrder, setIsLoadingUpdateOrder] = useState(false)

  const handleScroll = () => {
    const position = window.scrollY || window.pageYOffset
    setAffixed(position > 0)
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    DraftApi.getDraftOrders([searchParams.get("order_code") || ""])
      .then((res) => {
        setOrders(get(res, "data"))
        const couponOrder = get(res, "data.orderViews.0.couponCode", "")
        setCoupon(!isNil(couponOrder) ? couponOrder : "")
      })
      .catch(() => {
        setMessage("Đã có lỗi xảy ra, vui lòng thử lại sau")
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const newData = filter(
      map(data, (item) => ({
        ...item,
        valid: compareBetween(item.validFrom || "", item.validTo || ""),
        remainingDate: dayjs(item.validTo).diff(dayjs(), "day").toString(),
      })),
      "valid"
    )

    setListCoupon(sortByRemaining(newData))
  }, [data])

  const handleCheckCoupon = (cp?: string) => {
    if (!cp) return
    onCheckCoupon(
      { code: cp },
      {
        onSuccess: (data) => {
          handleAcceptCoupon(data?.code)
        },
        onError: () => {
          setIsOpenError(true)
        },
      }
    )
  }

  const handleAcceptCoupon = async (couponCode: string) => {
    const updateOrder = map(get(orders, "orderViews", []), (d) => ({
      addressId: parseInt(d.addressId ?? ""),
      depositOnDemand: d.depositOnDemand,
      code: d.code,
      remark: d.remark || null,
      couponCode,
      services: d.services,
    }))
    setIsLoadingUpdateOrder(true)
    try {
      await DraftApi.updateDraftOrders(updateOrder ?? [])
      window.location.href = `/cart-confirm?drafts=${searchParams.get("order_code")}&couponApply=true`
    } catch (error) {
      setMessage("Đã có lỗi xảy ra, vui lòng thử lại sau")
    } finally {
      setIsLoadingUpdateOrder(false)
    }
  }

  const handleSelectCoupon = (couponCode: string) => {
    setCoupon(couponCode)
  }

  const onClosePopupError = () => {
    setIsOpenError(false)
  }

  const sortByRemaining = (coupons: TCouponCode[]) => {
    return sortBy(coupons, (coupon) => {
      return (coupon?.remaining || 0) < 1 ? 1 : -1
    })
  }

  const onResetCoupon = () => {
    setCoupon("")
  }
  console.log(coupon)
  return (
    <Spin spinning={isLoadingListCp || isLoadingUpdateOrder || isPendingCheckCoupon}>
      <div className={classNames("h-screen bg-gray-50 relative pt-[50px]")}>
        <Header title="Mã giảm giá SaboMall" />
        <div className={classNames("sticky top-[49px] z-50", affixed && "shadow-sm")}>
          <SearchBox onApplyCoupon={handleAcceptCoupon} onResetCoupon={onResetCoupon} />
        </div>
        <Divider className="[&_.ant-divider-inner-text]:text-gray_600 my-2 px-2 text-xs">Hoặc chọn 1 voucher</Divider>
        <div className="px-2 pb-[112px]">
          <div className="mb-2 text-gray_900 font-medium">Voucher của bạn ({listCoupon.length})</div>
          {!isEmpty(listCoupon) ? (
            <>
              <VoucherList data={listCoupon} onSelectCouponCb={handleSelectCoupon} couponSelected={coupon} />
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-6">
              <img src="/cart/icon-empty-voucher.svg" alt="" className="opacity-50" />
              <div className="text-xs text-gray_600">Bạn chưa có mã giảm giá nào!!</div>
            </div>
          )}
        </div>
        <BottomSection onApply={() => handleCheckCoupon(coupon)} count={coupon ? 1 : 0} disabled={!coupon} />
      </div>
      <Modal title="" width={343} open={isOpenError} footer={null} centered closable={false} wrapClassName="[&_.ant-modal-content]:p-0">
        <div className="p-4">
          <p className="text-gray_900 text-[14px] leading-[22px] text-center mb-4">Voucher không hợp lệ hoặc đã hết sử dụng. Bạn vui lòng kiểm tra lại!</p>
          <Button type="primary" className="w-full h-[40px]" title="Xác nhận" onClick={onClosePopupError} />
        </div>
      </Modal>
    </Spin>
  )
}
