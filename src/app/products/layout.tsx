type Props = {
  children?: React.ReactNode
}

export default function LayoutScreenProducts({ children }: Props) {
  return <div className="min-h-screen product-detail bg-gradient-to-b from-[#F1F1F3] via-[#ECECED] to-[#F1F1F3]">{children}</div>
}
