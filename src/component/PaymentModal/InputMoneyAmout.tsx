import { WarningAlert } from "../DesignSystem/Basic/Alert"
import { FloatLabel } from "../DesignSystem/Basic/FloatLabel"
import { InputNumber } from "../DesignSystem/Basic/InputNumber"
import { FC } from "react"
import { vnFormatter } from "@/util/Currency"

type Props = {
  amount?: string
  setAmount: (value: string) => void
  totalAmount?: number // Số tiền cần thanh toán
  label?: string
}

export const MIN_AMOUNT_VND = 100000

export const InputMoneyAmout: FC<Props> = ({ amount = "", setAmount, totalAmount, label = "Số tiền chuyển thêm" }) => {
  // thấp hơn số tiền cần thanh toán
  const isLessThanMinAmount = totalAmount && Number(amount.replace(".", "")) < Number(totalAmount)

  // lớn hơn số tiền cần thanh toán và nhỏ hơn số tiền tối thiểu (100k)
  const isLessThanMinAmountVND = Number(amount) < MIN_AMOUNT_VND && Number(amount.replace(".", "")) >= Number(totalAmount || 0)

  return (
    <>
      <div className="w-full">
        <FloatLabel label={label} value={amount} className="mb-0">
          <InputNumber
            placeholder="0₫"
            autoComplete="nope"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full py-[13px] rounded-lg"
            decimalLength={0}
            onBlur={() => {
              if (isLessThanMinAmount) {
                setAmount(String(totalAmount))
              }
            }}
          />
        </FloatLabel>
        {isLessThanMinAmount && <div className="text-orange_800 text-xs mt-2">Bạn phải thanh toán số tiền là {vnFormatter(totalAmount)}</div>}

        {isLessThanMinAmountVND && (
          <WarningAlert className="mt-2">
            Lưu ý: Giao dịch chuyển khoản dưới <span className="text-gray_900">{vnFormatter(MIN_AMOUNT_VND)}</span> có thể mất nhiều thời gian để được xác nhận do thông báo từ Ngân hàng. Số tiền thanh
            toán thừa sẽ được cộng vào tài khoản trả trước của bạn để thanh toán các lần tiếp theo.
          </WarningAlert>
        )}
      </div>
    </>
  )
}
