import { Select } from "."
import type { Meta, StoryObj } from "@storybook/react"

const meta: Meta<typeof Select> = {
  component: Select,
}

export default meta

type Story = StoryObj<typeof Select>

export const InputText: Story = {
  args: {
    placeholder: "Placeholder",
  },
}
