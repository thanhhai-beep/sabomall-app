import { Image } from "antd"
import { every, isEmpty } from "lodash"
import { useRouter } from "next/navigation"
import { FC, useMemo } from "react"
import { css } from "@emotion/css"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useReBuyCart } from "@/hook/useOrder"

type Props = {
  isOpen: boolean
  codeOrder: string
  closeDrawer: () => void
  failList: any
  successList: any
}

const styleDrawer = css`
  .ant-drawer-body {
    padding: 16px !important;
  }
`

export const DrawConfirmRebuy: FC<Props> = ({ isOpen, codeOrder, closeDrawer, failList, successList }) => {
  const router = useRouter()
  const callReBuyAgain = useReBuyCart()
  const { setMessage } = useMessageNotification()

  const handleReBuyCart = () => {
    callReBuyAgain.mutateAsync(
      {
        code: codeOrder || "",
        data: {
          force: true,
        },
      },
      {
        onSuccess: (result: any) => {
          const listSuccessSkus: any = []
          result?.data?.successList?.forEach((item: any) => {
            item?.skus?.forEach((iSku: any) => listSuccessSkus.push(iSku?.skuId))
          })
          setMessage("Thêm vào giỏ hàng thành công")
          router.push(`/cart?isRebuy=true&listSkus=${listSuccessSkus}`)
        },
      }
    )
  }

  const renderContent = useMemo(() => {
    if (every(failList, { error: "out_of_stock" }) && !isEmpty(successList)) {
      return {
        title: "Sản phẩm đã hết hàng",
        des: "Xin lỗi, một số sản phẩm hiện đã hết hàng. Bạn có muốn tiếp tục mua các sản phẩm còn lại trong đơn hàng không?",
      }
    }
    if (every(failList, { error: "out_of_stock" }) && isEmpty(successList)) {
      return {
        title: "Tất cả sản phẩm đã hết hàng",
        des: "Xin lỗi, hiện tại tất cả sản phẩm đã hết hàng. Bạn có thể tham khảo những sản phẩm tương tự khác trên SaboMall",
      }
    }
    if (every(failList, { error: "stock_not_enough" })) {
      return {
        title: "Tồn kho không đủ",
        des: "Xin lỗi, một số sản phẩm có thể thiếu số lượng do tồn kho không đủ. Bạn có muốn tiếp tục mua lại đơn hàng này không?",
      }
    }
    return {
      title: "Sản phẩm không đủ số lượng",
      des: "Xin lỗi, một số sản phẩm có thể thiếu số lượng và một số sản phẩm đã hết hàng. Bạn có muốn tiếp tục mua đơn hàng này không?",
    }
  }, [failList, successList])

  return (
    <Drawer
      open={isOpen}
      title={<div className={"text-center text-sm font-semibold text-gray_900"}>{renderContent?.title}</div>}
      placement={"bottom"}
      showCloseIcon={true}
      closeIconClassName={"text-gray_600"}
      height={"auto"}
      boxClassName={css`
        text-align: left !important;
      `}
      rootClassName={styleDrawer}
      onClose={() => closeDrawer()}
    >
      <div className="">
        <div className="flex justify-center mt-4">
          <Image preview={false} width={160} height={160} src="/rebuy.png" alt="REBUY_ICON" />
        </div>
        <p className="m-0 mt-4 text-center text-xs text-gray_900">{renderContent?.des}</p>
        <div className="flex gap-x-2 w-full mt-8">
          <Button
            onClick={() => {
              closeDrawer()
            }}
            className="w-full"
            variant="cancel"
            size="large"
            title="Hủy bỏ"
          />
          {every(failList, { error: "out_of_stock" }) && isEmpty(successList) ? (
            <Button
              variant="primary"
              size="large"
              className="w-full"
              loading={callReBuyAgain.isPending}
              onClick={() => {
                router.push("/")
              }}
              title="Trang chủ"
            />
          ) : (
            <Button
              variant="primary"
              size="large"
              className="w-full"
              loading={callReBuyAgain.isPending}
              onClick={() => {
                handleReBuyCart()
              }}
              title="Tiếp tục"
            />
          )}
        </div>
      </div>
    </Drawer>
  )
}
