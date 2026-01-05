import { FloatLabel } from "./index"
import { InputText } from "@component/DesignSystem/Basic"
import { useArgs } from "@storybook/preview-api"
import type { Meta, StoryObj } from "@storybook/react"

const meta: Meta<typeof FloatLabel> = {
  component: FloatLabel,
}

export default meta

type Story = StoryObj<typeof FloatLabel>

export const Primary: Story = {
  args: {
    label: "Your name",
    value: "123",
  },

  render: function Render() {
    const [{ label, value }] = useArgs()

    return (
      <FloatLabel label={label} value={value}>
        <InputText value={value} />
      </FloatLabel>
    )
  },
}
