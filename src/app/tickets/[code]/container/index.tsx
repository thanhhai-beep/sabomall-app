"use client"

import TicketArchiveConfirm from "../section/TicketArchiveConfirm"
import TicketInformation from "../section/TicketInformation"
import TicketProgress from "../section/TicketProgress"
import TicketLoadingLayout from "../styled/TicketLoadingLayout"
import classNames from "classnames"
import { get } from "lodash"
import moment from "moment"
import { redirect, useParams } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { css } from "@emotion/css"
import { faAngleLeft } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useGetTicketDetail } from "@/hook/useTicketDetail"

function TicketDetail() {
  const { code } = useParams()
  const ticketDetailQuery = useGetTicketDetail(code as string)
  const [confirmArchiveModalVisible, setConfirmArchiveModalVisible] = useState(false)
  const { setMessage } = useMessageNotification()

  const handleChangeConfirmArchiveModalVisible = (visible: boolean) => {
    setConfirmArchiveModalVisible(visible)
  }

  useEffect(() => {
    const error = ticketDetailQuery?.error?.response
    if ((error?.data?.status === 400 && error?.data?.title === "claim_not_found") || error?.data?.title === "customer_not_owner_claim" || error?.data?.status === 404) {
      redirect("/not-found")
    }
  }, [ticketDetailQuery, setMessage])

  const ticketDetailData = useMemo(() => {
    return ticketDetailQuery?.data
  }, [ticketDetailQuery])

  const ticketMainInfomationData = useMemo(() => {
    if (ticketDetailData) {
      const { relatedOrder, relatedProduct, description, reasonView, solutionView, totalRefund, createdAt, thumbnail, notReceived, suggest, publicStateNewView, archived } = ticketDetailData

      const temp: { [key: string]: any } = {
        thumbnail: thumbnail,
        relatedOrder,
        relatedProduct,
        createdAt: moment(createdAt).format("HH:mm | DD/MM/YYYY"),
        reason: { name: get(reasonView, "name"), code: get(reasonView, "code") },
        notReceived,
        description,
        solution: get(solutionView, "name"),
        suggest,
        totalRefund: ticketDetailData.publicStateNewView?.code === "REFUND" ? (totalRefund ? totalRefund : "---") : undefined,
        publicStateNewView,
        archived,
      }

      return temp
    } else return {}
  }, [ticketDetailData])

  const ticketAttachments = useMemo(() => {
    const attachments = ticketDetailData?.attachments
    return attachments
  }, [ticketDetailData])

  if (ticketDetailQuery.isLoading)
    return (
      <>
        <TicketLoadingLayout />
      </>
    )

  return (
    <>
      <div
        className={classNames(
          "p-2 flex flex-col items-center bg-gray_50 gap-2 relative w-screen pt-4 overflow-y-auto",
          css({
            height: "calc(100vh - 56px)",
          })
        )}
      >
        <span className="absolute left-4 top-5 text-gray_900">
          <div onClick={() => window.history.back()}>
            <FontAwesomeIcon icon={faAngleLeft} className="text-gray_900" />
          </div>
        </span>

        <div className="text-base font-semibold">Chi tiết khiếu nại</div>
        <section className="w-full mx-2 mt-3">
          <TicketProgress isArchived={ticketDetailData?.archived} />
        </section>

        <section className="w-full mx-2">
          <TicketInformation data={ticketMainInfomationData} attachments={ticketAttachments} />
        </section>
      </div>
      {ticketDetailData && ["REFUND", "REJECT"].includes(ticketDetailData?.publicStateNewView?.code) && !ticketDetailData?.archived && (
        <section className="fixed bottom-0 w-full p-2 flex items-center justify-center bg-white">
          <Button
            size="large"
            title="Đóng khiếu nại"
            className="w-full !h-10"
            onClick={() => {
              handleChangeConfirmArchiveModalVisible(true)
            }}
          />
        </section>
      )}

      <TicketArchiveConfirm open={confirmArchiveModalVisible} onCancel={() => handleChangeConfirmArchiveModalVisible(false)} />
    </>
  )
}

export default TicketDetail
