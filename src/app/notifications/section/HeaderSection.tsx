import { faGear } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { usePostReadNotification } from "@/hook/useNotifications"

export const HeaderSection = ({ setIsSetting }: { setIsSetting: (value: boolean) => void }) => {
  const { mutate: mutatePostRead } = usePostReadNotification()

  const handleReadAll = () => {
    mutatePostRead()
  }

  return (
    <div className="h-12 flex items-center justify-between px-4 fixed top-0 left-0 w-full z-50 bg-gray_50">
      <div className="flex flex-row justify-between w-full items-center">
        <div className="text-base text-gray_900 font-medium select-none">Thông báo</div>
        <div className="flex gap-4">
          <div onClick={handleReadAll} className="flex items-center gap-1 text-sm text-gray_600">
            Đánh dấu đã đọc
            {/* <span className="text-gray_600">
              <FontAwesomeIcon icon={faCheck} />
            </span> */}
          </div>
          <span onClick={() => setIsSetting(true)} className="text-gray_600">
            <FontAwesomeIcon icon={faGear} />
          </span>
        </div>
      </div>
    </div>
  )
}
