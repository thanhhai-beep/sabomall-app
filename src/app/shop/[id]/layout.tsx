type Props = {
  children?: React.ReactNode
}

export default function LayoutScreenShop({ children }: Props) {
  return <div className={"shop-layout"}>{children}</div>
}
