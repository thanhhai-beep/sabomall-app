"use client"

import Image from "next/image"
import { useEffect } from "react"

export default function ErrorScreenProductsDetail({ error }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="w-full h-screen justify-center items-center flex flex-col">
      <div className="flex flex-col items-center">
        <Image src={"/img-404.png"} width={548} height={400} alt="" className="w-[400px] h-auto" />
        <span className="mt-[26px] text-gray_600">Không tìm thấy thông tin sản phẩm</span>
      </div>
    </div>
  )
}
