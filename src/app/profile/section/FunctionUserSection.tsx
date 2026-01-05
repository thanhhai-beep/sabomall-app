import { Divider } from "antd"
import { isEmpty, last } from "lodash"
import { useRouter } from "next/navigation"
import React, { useMemo } from "react"
import { faChevronRight, faStore, faWallet } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetListTicketInfinity } from "@/hook/useTicket"

export const FunctionUserSection: React.FC = () => {
  const router = useRouter()
  const { data } = useGetListTicketInfinity({ publicStates: [], page: 0, size: 10, sort: "createdAt:desc", solutionCode: [] })

  const countTicket = useMemo(() => (!isEmpty(data?.pages) ? last(data?.pages)?.totalCount : 0), [data])

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-white rounded-xl py-3 px-4 flex flex-col gap-3">
        <div className="flex justify-between items-center cursor-pointer" onClick={() => router.push("/prepaid-account/history")}>
          <div className="flex items-center">
            <FontAwesomeIcon icon={faWallet} className="text-xs text-gray_900" />
            <span className="text-xs text-gray_900 ml-2">Tài khoản trả trước</span>
          </div>
          <FontAwesomeIcon icon={faChevronRight} className="text-xs text-gray_900" />
        </div>
        <Divider className="m-0 bg-[#F2F2F2]" />
        <div className="flex justify-between items-center cursor-pointer" onClick={() => router.push("/tickets?publicStates=PROCESSING")}>
          <div className="flex items-center">
            <FontAwesomeIcon icon={faStore} className="text-xs text-gray_900" />
            <span className="text-xs text-gray_900 ml-2">Khiếu nại</span>
            {(countTicket || 0) > 0 && <span className="rounded-[10px] text-[10px] bg-primary text-white px-2 py-1 ml-1">{countTicket}</span>}
          </div>
          <FontAwesomeIcon icon={faChevronRight} className="text-xs text-gray_900" />
        </div>
      </div>
    </div>
  )
}
