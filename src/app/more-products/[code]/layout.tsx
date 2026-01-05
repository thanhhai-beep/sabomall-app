type Props = {
  children?: React.ReactNode
}

export default function LayoutMoreProducts({ children }: Props) {
  return <div className={"more-products-layout"}>{children}</div>
}
