import { Button } from "antd"

type Props = {
  openChooseProperties: (value: boolean) => void
  setIsBuyNow: (value: boolean) => void
}

export const FooterAction: React.FC<Props> = ({ openChooseProperties, setIsBuyNow }) => {
  return (
    <footer className="flex items-center justify-between fixed bottom-0 left-0 w-full h-[72px] bg-white z-50 py-4">
      <Button onClick={() => openChooseProperties(true)} className="tex-sm flex-1 mr-2 ml-4 bg-orange_300 text-orange_800 border-none h-full rounded-lg">
        Thêm vào giỏ hàng
      </Button>
      <Button
        onClick={() => {
          setIsBuyNow(true)
          openChooseProperties(true)
        }}
        className="tex-sm flex-1 ml-2 mr-4  bg-orange_800 text-white h-full border-none rounded-lg"
      >
        Mua ngay
      </Button>
    </footer>
  )
}
