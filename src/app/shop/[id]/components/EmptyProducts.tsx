import Image from "next/image"

export const EmptyProducts = () => {
  return (
    <div className="mt-12  overflow-hidden items-center content-center">
      <div className="flex flex-row justify-center mt-4">
        <Image width={130} height={120} src={"/img/cart_empty.png"} className="object-contain" alt={""} />
      </div>
      <div className="flex flex-row justify-center mt-4">
        <div className="text-xs text-gray_700 font-normal">Không có sản phẩm nào!</div>
      </div>
    </div>
  )
}
