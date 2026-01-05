import { InputFloatLabel } from "./index"
import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react"

const meta: Meta<typeof InputFloatLabel> = {
  component: InputFloatLabel,
}

export default meta

type Story = StoryObj<typeof InputFloatLabel>

export const Primary: Story = {
  args: {
    floatLabelProps: {
      label: "Your name",
    },
  },

  render: function Render() {
    //const [{ label, value }, updateArgs] = useArgs()
    const [value, setValue] = useState("")

    return (
      <InputFloatLabel
        floatLabelProps={{
          label: "Your name",
          value: value,
        }}
        inputProps={{
          value: value,
          onChange: (e) => setValue(e.target.value),
        }}
      />
    )
  },
}
