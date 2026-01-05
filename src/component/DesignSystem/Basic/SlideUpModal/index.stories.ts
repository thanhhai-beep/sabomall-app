import { SlideUpModal } from "."
import type { Meta, StoryObj } from "@storybook/react"

const meta: Meta<typeof SlideUpModal> = {
  component: SlideUpModal,
}

export default meta

type Story = StoryObj<typeof SlideUpModal>

export const Primary: Story = {
  args: {
    isOpen: false,
    className: "",
    isPending: false,
    showXmark: false,
    children: undefined,
  },
}
