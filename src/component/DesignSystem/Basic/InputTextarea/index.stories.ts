import { InputTextArea as Input } from "."
import type { Meta, StoryObj } from "@storybook/react"

const meta: Meta<typeof Input> = {
  component: Input,
}

export default meta

type Story = StoryObj<typeof Input>

export const InputText: Story = {
  args: {
    placeholder: "Placeholder",
  },
}
