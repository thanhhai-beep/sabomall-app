import TicketProgressStyled from "../styled/TicketProgressStyled"
import { StepProps, Typography } from "antd"
import classNames from "classnames"
import { cloneDeep } from "lodash"
import moment from "moment"
import { useParams } from "next/navigation"
import { useMemo } from "react"
import { faCopy } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useTicketHistories, useTicketStatuses } from "@/hook/useTicketDetail"

type TicketProgressProps = {
  isArchived?: boolean | undefined
}

function TicketProgress(props: TicketProgressProps) {
  const { isArchived } = props
  const { code } = useParams()
  const ticketStatusQuery = useTicketStatuses()
  const ticketHistoriesQuery = useTicketHistories(code as string)

  const states = useMemo(() => {
    const cloneDataStatus = cloneDeep(ticketStatusQuery.data) || []
    const cloneStates = cloneDeep(ticketHistoriesQuery.data) || []
    let temp: any
    if (cloneStates && cloneStates.length > 2) {
      if (cloneStates[cloneStates.length - 1].state === "REJECT") {
        temp = cloneDataStatus?.filter((stt) => stt.code !== "REFUND")
      }
      if (cloneStates[cloneStates.length - 1].state === "REFUND") {
        temp = cloneDataStatus?.filter((stt) => stt.code !== "REJECT")
      }
    } else if (cloneStates && cloneStates.length === 2 && !["PROCESSING"].includes(cloneStates[cloneStates.length - 1].state)) {
      if (cloneStates[cloneStates.length - 1].state === "REJECT") {
        temp = cloneDataStatus?.filter((stt) => !["REFUND", "PROCESSING"].includes(stt.code as string))
      }
      if (cloneStates[cloneStates.length - 1].state === "REFUND") {
        temp = cloneDataStatus?.filter((stt) => !["REJECT", "PROCESSING"].includes(stt.code as string))
      }
    } else {
      temp = cloneDataStatus?.filter((stt) => stt.code && !["REFUND", "REJECT"].includes(stt.code))
      temp &&
        temp.push({
          code: "RESULT",
          name: "Từ chối/Hoàn tiền",
        })
    }

    return Array.isArray(temp)
      ? temp?.map((status: any) => {
          const currentState: any = cloneStates?.find((state) => state.state === status.code) || undefined
          const prevState: any = cloneStates?.find((state) => state.previousState === status.code) || undefined
          return {
            ...status,
            title: (
              <span key={status.code} className={classNames(currentState ? "text-primary" : "text-gray_600", "text-xs")}>
                {status.name}
              </span>
            ),
            description: currentState ? moment(currentState?.timestamp).format("HH:mm | DD/MM/YYYY") : null,
            status:
              cloneStates && (cloneStates?.indexOf(prevState) > cloneStates?.indexOf(currentState) || (cloneStates?.indexOf(prevState) < 0 && cloneStates.length >= temp?.length))
                ? "finish"
                : currentState
                  ? "progress"
                  : "wait",
          }
        })
      : ([] as StepProps[])
  }, [ticketStatusQuery, ticketHistoriesQuery])

  return (
    <>
      <div className="p-2 rounded-md bg-white flex flex-col gap-4 w-full">
        <div className="text-xs text-gray_600 flex items-center justify-between gap-1">
          <span className="flex gap-1">
            <span>Mã khiếu nại: </span>
            <span>
              <Typography.Paragraph
                copyable={{
                  icon: <FontAwesomeIcon icon={faCopy} className="text-gray_600 text-sm" />,
                }}
                className={classNames("text-xs text-gray_600 mb-0", "[&.ant-typography>.ant-typography-copy>.anticon-copy]:!text-gray_600")}
              >
                {code}
              </Typography.Paragraph>
            </span>
          </span>
          {isArchived && <span className={classNames("capitalize text-green_900 font-medium")}>Đã kết thúc khiếu nại</span>}
        </div>
        <TicketProgressStyled items={states} />
      </div>
    </>
  )
}

export default TicketProgress
