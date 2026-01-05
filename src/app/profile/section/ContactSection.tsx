import Image from "next/image"
import { Link } from "@component/Link"

export const ContactSection = () => {
  return (
    <div className={"bg-white grid gap-4 p-2 rounded-xl text-gray_900"}>
      <span className={"text-sm font-semibold "}>Liên hệ với chúng tôi</span>
      <Link href={"https://zalo.me/3182065318241696928?spm=fxg_4437992.offer-search.0.0.4585669b8OrT5G"} className={"text-gray_900 no-underline text-xs grid gap-2 w-20 justify-items-center"}>
        <Image src={"/icons/icon_zalo.png"} alt={""} width={24} height={24} />
        Chat Zalo
      </Link>
    </div>
  )
}
