import { Image } from "antd"
import classNames from "classnames"
import { css } from "@emotion/css"
import { useCurrency } from "@/hook/currency"
import { EIProductInfo } from "@/type/EIInformation"

type Data = {
  [key: string]: string
} & object

const conditionsMaping: Data = {
  new: "Mới 100%",
  used: "Đã qua sử dụng",
}

function ProductItem({ item }: { item: EIProductInfo; idx: number }) {
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  // const [expanded, setExpanded] = useState<boolean>(true)

  return (
    <article className="my-3">
      <div className="space-y-2">
        <div className="flex gap-3 items-start rounded-md">
          <div className="flex w-20">
            <Image preview={false} src={item?.productImgs?.[0] || `/img/product/product-empty-img.png`} alt={"img"} className="w-20 h-20 rounded-lg object-contain" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-sm font-normal">{item?.productName || ""}</span>
            <span>
              <div className="flex w-full justify-between items-center">
                <span className="flex items-center">
                  <span className="text-primary font-medium">{formatOriginCurrency(item?.memberPrice || item?.price, true)?.formattedAmount}</span>
                  <span className="text-xs text-gray_600 text-right">({convertOriginToTargetCurrency(item?.memberPrice || item?.price, true)?.formattedAmount})</span>
                </span>
                <span>x{item?.quantity}</span>
              </div>
            </span>
          </div>
        </div>

        <div className="p-2 bg-gray_50 rounded">
          <div className="flex gap-2 flex-wrap">
            <Image.PreviewGroup>
              {item.productImgs
                ?.filter((_value, index) => index !== 0)
                .map((url, idx) => (
                  <Image
                    key={idx}
                    src={url}
                    className="w-16 h-16 rounded-lg shadow-sm object-contain"
                    preview={{
                      mask: <i className="fa-regular fa-eye"></i>,
                      maskClassName: classNames("rounded-lg"),
                    }}
                  />
                ))}
            </Image.PreviewGroup>
          </div>
          <div className="space-y-2 mt-2">
            <div className="flex w-full items-start justify-between leading-[18px]">
              <span className="text-gray_600 text-xs whitespace-nowrap">Tình trạng</span>
              <span>{conditionsMaping[item?.condition] || "---"}</span>
            </div>

            <div className="flex w-full items-start justify-between leading-[18px]">
              <span className="text-gray_600 text-xs whitespace-nowrap">Thương hiệu, nhãn hiệu</span>
              <span className={classNames("w-1/2 text-right", css({ wordBreak: "break-word" }))}>{item?.brand || "---"}</span>
            </div>

            <div className="flex w-full items-start justify-between leading-[18px]">
              <span className="text-gray_600 text-xs whitespace-nowrap">Xuất xứ</span>
              <span className="w-1/2 text-right">{item?.origin || "---"}</span>
            </div>

            <div className="flex w-full items-start justify-between leading-[18px]">
              <span className="text-gray_600 text-xs whitespace-nowrap">Đơn vị tính</span>
              <span className="w-1/2 text-right">{item?.unit || "---"}</span>
            </div>

            <div className="flex w-full items-start justify-between leading-[18px]">
              <span className="text-gray_600 text-xs whitespace-nowrap">Công dụng</span>
              <span className={classNames("w-1/2 text-right", css({ wordBreak: "break-word" }))}>{item?.uses || "---"}</span>
            </div>

            <div className="flex w-full items-start justify-between leading-[18px]">
              <span className="text-gray_600 text-xs whitespace-nowrap">Thông số kĩ thuật</span>
              <span className={classNames("whitespace-pre-wrap w-1/2 text-right", css({ wordBreak: "break-word" }))}>{item?.spec || "-- - "}</span>
            </div>

            <div className="flex w-full items-start justify-between leading-[18px]">
              <span className="text-gray_600 text-xs whitespace-nowrap">Ghi chú/Yêu cầu khác</span>
              <span className={classNames("w-1/2 text-right", css({ wordBreak: "break-word" }))}>{item?.note || "---"}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ProductItem
