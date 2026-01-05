import { Input, type InputProps, type InputRef } from "antd"
import classNames from "classnames"
import { FC, RefObject, useEffect, useRef, useState } from "react"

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
}

/**
 * Custom input number, ko cho phép nhập ký tự đặc biệt, format số dạng việt nam
 * VD: 1.000,00
 * Có thể dùng được trong antd form
 */
export const InputNumber: FC<Props> = ({ decimalLength = 999, isAllowFormat = true, value, onChange, isAllowNagative = false, autoFocus, className, ...props }) => {
  const [number, setNumber] = useState("")
  const inputRef: RefObject<InputRef> | undefined = useRef() as RefObject<InputRef>

  const parseNumber = (value: string) => {
    const valuePassed = value
      .replace(/\./g, "")
      .replace(/,/g, ".")
      .replace(/(\..*)\./g, "$1")

    if (!isAllowFormat) return valuePassed.replaceAll(".", ".")

    if (decimalLength && decimalLength > 0) {
      const parts = valuePassed.split(".")

      if (parts[1]?.length > decimalLength) {
        parts[1] = parts[1].substring(0, decimalLength)
      }

      return parts.join(".")
    }

    return valuePassed.split(".")[0]
  }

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
    const newNumber = e.target.value
    if (newNumber.length < 1) {
      setNumber(newNumber)
      onChange?.(e)
      return
    }

    if (isAllowNagative && newNumber.length === 1 && newNumber.at(0) === "-") {
      setNumber(newNumber)
      onChange?.(e)
      return
    }

    const regex = isAllowNagative ? /^-?\d+$/ : /^\d+$/

    const numberPart = String(newNumber)
    const isNumberOnly = regex.test(numberPart.replaceAll(",", "").replaceAll(".", ""))
    if (!isNumberOnly) {
      return
    }

    e.target.value = parseNumber(newNumber)
    setNumber(newNumber)
    onChange?.(e)
  }

  useEffect(() => {
    if (!autoFocus) return

    setTimeout(() => {
      inputRef?.current?.focus()
    }, 200)
  }, [autoFocus])

  const v = value || number

  return (
    <Input
      ref={inputRef}
      placeholder=""
      size="large"
      className={classNames(className, "rounded shadow-none hover:border-neutral_300 focus:border-primary text-xs")}
      value={v ? formatNumber(String(v)) : ""}
      onChange={onNumberChange}
      {...props}
    />
  )
}
