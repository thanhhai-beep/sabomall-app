export const ErrorBoundary = ({ reset }: any) => {
  return (
    <div className="flex flex-col items-center justify-center px-3 h-full">
      <h3>Something went wrong!</h3>
      <div className=" grid grid-cols-2 gap-2 w-full">
        <button
          onClick={() => {
            window.location.replace(`/`)
          }}
          className=" bg-white border border-neutral_300 text-sm text h-[38px] rounded-lg"
        >
          Trang chủ
        </button>

        <button
          onClick={() => {
            reset()
          }}
          className=" bg-primary  text-sm  text-white h-[38px] rounded-lg"
        >
          Thử lại
        </button>
      </div>
    </div>
  )
}
