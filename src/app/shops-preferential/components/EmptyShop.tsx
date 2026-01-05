import Image from "next/image"

export const EmptyShop = () => {
  return (
    <div className={"flex flex-col justify-center items-center gap-4 mt-10"}>
      <Image src={"emptyShop.png"} alt={"empty"} width={80} height={80} />
      <p className={"text-sm text-gray_600 m-0"}>Danh sách shop trống !!!</p>
    </div>
  )
}
