import { Input, type InputProps, type InputRef } from "antd"
import classNames from "classnames"
import { FC, RefObject, useRef } from "react"
import { faCircleXmark } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type Props = InputProps & {
  /**
   * truyền 0 tức là ko cho nhập số thập phân, ko truyền gì là ko giới hạn số thập phân
   * @default 999
   */
  decimalLength?: number

  /**
   * Cho nhập âm hay ko, mặc định là không
   * @default false
   */
  isAllowNagative?: boolean

  /**
   * Nhập mà ko format (vd: số điện thoại, số tài khoản ngân hàng)
   * @default true
   */
  isAllowFormat?: boolean
  title: string
  value: string
}

/**
 * Custom input number, ko cho phép nhập ký tự đặc biệt, format số dạng việt nam
 * VD: 1.000,00
 * Có thể dùng được trong antd form
 */
export const InputNumber: FC<Props> = ({ decimalLength = 999, isAllowFormat = true, value, onChange, isAllowNagative = false, title, ...props }) => {
  const inputRef: RefObject<InputRef> | undefined = useRef() as RefObject<InputRef>

  function formatNumber(value: string) {
    if (!isAllowFormat) return value
    const regex = isAllowNagative ? /[^-?\d.]+/g : /[^\d.-]+/g

    const parssedValue = value.replace(regex, "")
    if (value === ".") {
      return "0"
    }

    const parts: string[] = decimalLength ? parssedValue.toString().split(".") : [parssedValue.replaceAll(".", "")]

    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    if (decimalLength && parts[1]?.length) {
      parts[1] = parts[1]?.length > decimalLength ? parts[1].substring(0, decimalLength) : parts[1]
    }
    return parts.join(",")
  }

  const onNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.({ target: { value: formatNumber(e.target.value) } } as any)
  }

  return (
    <div className=" relative  w-full">
      <Input
        ref={inputRef}
        placeholder=""
        value={formatNumber(value ?? "")}
        onChange={onNumberChange}
        maxLength={30}
        type="text"
        autoCorrect="off"
        autoComplete="off"
        inputMode="numeric"
        {...props}
        className={classNames("h-[44px] outline-none  caret-primary focus:border-primary px-4 border border-gray_200  w-full rounded-lg", props.className)}
      />
      <div className=" bg-white absolute top-[-8px]  left-[14px] px-[3px] text-gray_600 text-xs">{title}</div>
      {value ? (
        <FontAwesomeIcon
          onClick={() => {
            onChange?.({ target: { value: "" } } as any)
            setTimeout(() => {
              inputRef.current?.focus()
            }, 200)
          }}
          icon={faCircleXmark}
          className=" text-gray_300 text-sm absolute right-4 top-4"
        />
      ) : (
        <></>
      )}
    </div>
  )
}
