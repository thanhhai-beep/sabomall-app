"use client"

import { Button } from "antd"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const Error = () => {
  const [countTime, setCountTime] = useState(5)
  const route = useRouter()

  useEffect(() => {
    const interval = setInterval(() => {
      if (countTime > 0) setCountTime(countTime - 1)
      if (countTime === 0) {
        clearInterval(interval)
        route.push("/")
      }
    }, 1000)

    return () => {
      clearInterval(interval)
    }
  }, [countTime, route])

  return (
    <div className="w-screen h-screen overflow-hidden bg-[#FEF3F0]">
      <div className="flex flex-col items-center justify-center gap-24 m-auto h-full">
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="text-base font-medium mb-6">Opss... Không Tìm Thấy Trang !!</div>
          <Image src={`/img-404.png`} width={168} height={120} alt="img 404" />
          <span className="text-xs text-gray_700">Rất xin lỗi, trang này hiện không khả dụng.</span>
          <Button onClick={() => route.push("/")} type="primary" className="text-sm h-10 bg-primary text-white">
            Về trang chủ ({countTime}s)
          </Button>
        </div>
      </div>
    </div>
  )
}
export default Error
