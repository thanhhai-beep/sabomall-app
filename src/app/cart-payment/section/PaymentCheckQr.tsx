import classNames from "classnames"
import { PAYMENT_CHECK_QR } from "public/payment"

export const PaymentCheckQRCode = () =>
  // { onBack }: { onBack: () => void; onCheckPayment?: () => void }
  {
    // function millisecondToCountdown(millis: number) {
    //   const seconds = Math.floor((millis / 1000) % 60)
    //   const minutes = Math.floor((millis / (1000 * 60)) % 60)
    //   const hours = Math.floor((millis / (1000 * 60 * 60)) % 24)
    //
    //   return (hours > 0 ? hours.toString().padStart(2, "0") + ":" : "") + (minutes > 0 ? minutes.toString().padStart(2, "0") + ":" : "") + seconds.toString().padStart(2, "0")
    // }
    // const [time, setTime] = useState<number>(2 * 60 * 1000)
    /* eslint-disable */
    // useEffect(() => {
    //   const interval = setInterval(() => {
    //     // if (time === 0) {
    //     // } else {
    //
    //     setTime((value) => {
    //       if (value - 1000 === 0) {
    //         clearInterval(interval)
    //         onCheckPayment()
    //       }
    //       return value - 1000
    //     })
    //     // }
    //   }, 1000)
    //   return () => {
    //     clearInterval(interval)
    //   }
    // }, [])

    return (
      <div className=" bg-white  items-center flex flex-col h-screen p-4">
        <img src={PAYMENT_CHECK_QR} className="w-[222px]  mt-[80px] h-[160px] object-contain" />
        <div className={classNames("capitalize text-2xl font-bold mt-8 mb-4 text-primary ")}>{"Đang xử lý..."}</div>
        {/*{time > 0 ? (*/}
        {/*  <div className="text-sm text-gray_300 mb-4">*/}
        {/*    (Tối Đa <span className="text-primary">{millisecondToCountdown(time)}</span> Giây){" "}*/}
        {/*  </div>*/}
        {/*) : (*/}
        {/*  <></>*/}
        {/*)}*/}
        <div className="text-xs text-gray_900 text-center  mb-14">Việc chuyển khoản có thể mất một thời gian ngắn để được xác nhận và xử lý. Vui lòng đợi trong giây lát</div>

        <div className=" grid grid-cols-2 gap-2 w-full">
          <button
            onClick={() => {
              window.location.replace(`/cart`)
            }}
            className=" bg-white border border-neutral_300 text-sm h-[38px] rounded-lg"
          >
            Tiếp tục mua hàng
          </button>

          <button
            onClick={() => {
              window.location.replace(`/orders?statuses=NEW`)
            }}
            className=" bg-primary  text-sm  text-white h-[38px] rounded-lg"
          >
            Quản lý đơn
          </button>
        </div>
      </div>
    )
  }
