import { faAngleLeft } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function TicketLoadingLayout() {
  return (
    <section>
      <div className="p-2 flex flex-col items-center bg-gray_50 gap-2 relative w-screen pt-4 min-h-screen overflow-y-auto">
        <span className="absolute left-4 top-5">
          <FontAwesomeIcon icon={faAngleLeft} className="" />
        </span>
        <div className="text-base font-semibold">Chi tiết khiếu nại</div>

        <section className="w-full mx-2 mt-3 bg-white rounded-md p-2">
          {/* <TicketProgress /> */}
          <div className="animate-pulse space-y-3">
            <div className="h-5 rounded-md w-1/5 bg-gray_650"></div>
            <div className="flex items-center justify-center">
              <div className="h-5 rounded-md w-1/2 bg-gray_650"></div>
            </div>
            <div className="flex gap-2 mt-2">
              <div className="flex flex-col w-full gap-2 items-center">
                <div className="h-5 rounded-md w-1/2 bg-gray_650"></div>
                <div className="h-5 rounded-md w-full bg-gray_650"></div>
              </div>
              <div className="flex flex-col w-full gap-2 items-center">
                <div className="h-5 rounded-md w-1/2 bg-gray_650"></div>
                <div className="h-5 rounded-md w-full bg-gray_650"></div>
              </div>
              <div className="flex flex-col w-full gap-2 items-center">
                <div className="h-5 rounded-md w-1/2 bg-gray_650"></div>
                <div className="h-5 rounded-md w-full bg-gray_650"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full mx-2 mt-3 bg-white rounded-md p-2">
          {/* <TicketInfomation data={ticketMainInfomationData} attachments={ticketAttachments} /> */}
          <div className="flex items-center gap-3">
            <div className="h-20 w-20 rounded-md bg-gray_650"></div>

            <div className="flex flex-1 flex-col w-full gap-2 items-start">
              <div className="h-5 rounded-md w-1/2 bg-gray_650"></div>
              <div className="h-5 rounded-md w-1/3 bg-gray_650"></div>
              <div className="h-5 rounded-md w-full bg-gray_650"></div>
            </div>
          </div>

          <div className="rounded-xl bg-gray_50 mt-3 p-2 flex flex-col gap-2">
            <div className="flex justify-between">
              <div className="h-5 rounded-md w-1/3 bg-neutral_300"></div>
              <div className="h-5 rounded-md w-1/3 bg-gray_850 opacity-10"></div>
            </div>
            <div className="flex justify-between">
              <div className="h-5 rounded-md w-1/3 bg-neutral_300"></div>
              <div className="h-5 rounded-md w-1/3 bg-gray_850 opacity-10"></div>
            </div>
            <div className="flex justify-between">
              <div className="h-5 rounded-md w-1/3 bg-neutral_300"></div>
              <div className="h-5 rounded-md w-1/3 bg-gray_850 opacity-10"></div>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-3">
            <div className="h-5 rounded-md w-1/4 bg-gray_650"></div>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 5 }, (_, index) => index + 1).map((ele) => (
                <div key={ele} className="h-[90px] w-[90px] rounded-md bg-gray_650"></div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}

export default TicketLoadingLayout
