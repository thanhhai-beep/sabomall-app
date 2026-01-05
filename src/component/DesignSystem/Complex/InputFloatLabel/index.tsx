import { InputText, InputTextProps } from "@component/DesignSystem/Basic"
import { FloatLabel, FloatLabelProps } from "@component/DesignSystem/Basic/FloatLabel"

interface Props {
  floatLabelProps: FloatLabelProps
  inputProps?: InputTextProps
}

export const InputFloatLabel = (props: Props) => {
  return (
    <FloatLabel {...props.floatLabelProps}>
      <InputText {...props.inputProps} />
    </FloatLabel>
  )
}
