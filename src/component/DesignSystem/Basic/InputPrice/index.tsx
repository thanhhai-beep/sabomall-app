import { Input, type InputProps, type InputRef } from "antd"
import classNames from "classnames"
import { FC, RefObject, useEffect, useRef, useState } from "react"

type Props = InputProps & {}

export const InputPrice: FC<Props> = ({ value, onChange, autoFocus, className, ...props }) => {
  const [number, setNumber] = useState("")
  const inputRef: RefObject<InputRef> | undefined = useRef() as RefObject<InputRef>

  const currencyFormatter = (value: any) => {
    const cleanedValue = String(value).replace(/[^\d,]/g, "")
    return cleanedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
  }

  const currencyParser = (value: string) => {
    return value ? value.replace(/[^\d,]/g, "") : ""
  }

  const onNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    e.target.value = currencyParser(val)
    const regex = /^[0-9]\d*([,.]\d{0,2})?$/

    if (val.length > 0) {
      const isBol = regex.test(currencyParser(val))
      if (!isBol) return
    }

    setNumber(val)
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
      className={classNames(className, "border border-neutral_300 hover:border-neutral_300 h-9 rounded shadow-none text-xs focus:border-primary")}
      value={v ? currencyFormatter(v) : ""}
      onChange={onNumberChange}
      {...props}
    />
  )
}
