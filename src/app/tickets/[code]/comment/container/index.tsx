"use client"

import { useRouter } from "next/navigation"
import { Suspense } from "react"
import { faAngleLeft } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import CommentList from "@/component/Comment/CommentList"

function TicketComment() {
  const route = useRouter()

  return (
    <>
      <div className="pt-4 flex flex-col items-center bg-gray_50 gap-4 relative w-screen h-full">
        <span className="absolute left-4 top-5 text-gray_900">
          <div onClick={() => route.back()}>
            <FontAwesomeIcon icon={faAngleLeft} className="text-gray_900" />
          </div>
        </span>
        <div className="text-base font-semibold">Trao đổi khiếu nại</div>
        <section className="w-full bg-white flex-1">
          <Suspense>
            <CommentList />
          </Suspense>
        </section>
      </div>
    </>
  )
}

export default TicketComment
