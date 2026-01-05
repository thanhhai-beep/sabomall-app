import { FC, ReactNode } from "react"
import { css } from "@emotion/css"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useCurrency } from "@/hook/currency"

type Props = {
  title: string
  content: string | ReactNode
  oldPrice: number
  newPrice: number
  openDrawer: boolean
  isInland?: boolean
  setOpenDrawer?: (value: boolean) => void
}

const styleDrawer = css`
  .ant-drawer-body {
    padding: 16px !important;
  }
`

export const DrawChangeFee: FC<Props> = ({ title, content, oldPrice, newPrice, openDrawer, isInland, setOpenDrawer }) => {
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()

  return (
    <Drawer
      open={newPrice !== oldPrice && openDrawer}
      title={<div className={"text-center text-sm font-semibold text-gray_900"}>{title}</div>}
      placement={"bottom"}
      showCloseIcon={true}
      closeIconClassName={"text-gray_600"}
      height={"auto"}
      boxClassName={css`
        text-align: left !important;
      `}
      rootClassName={styleDrawer}
      onClose={() => setOpenDrawer?.(false)}
      destroyOnClose
    >
      <div className="mt-2">
        <span className="text-xs font-normal text-gray_900">{content}</span>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between mt-6">
          <span className="text-xs text-gray_700"> {isInland ? "Phí cũ" : "Đơn giá cũ"} </span>
          <span className="text-xs text-gray_900">
            {formatOriginCurrency(oldPrice, true)?.formattedAmount} <span className="text-gray_300"> ({convertOriginToTargetCurrency(oldPrice, true)?.formattedAmount})</span>
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray_700">{isInland ? "Phí mới" : "Đơn giá mới"}</span>
          {newPrice != null ? (
            <span className="text-xs text-primary ">
              {formatOriginCurrency(newPrice, true)?.formattedAmount} <span className="text-gray_300"> ({convertOriginToTargetCurrency(newPrice, true)?.formattedAmount})</span>
            </span>
          ) : (
            <span className="text-xs text-gray_700">Đang cập nhật</span>
          )}
        </div>
      </div>
      <Button className="w-full mt-6" size="large" type="primary" onClick={() => setOpenDrawer?.(false)} title="Đóng" />
    </Drawer>
  )
}
