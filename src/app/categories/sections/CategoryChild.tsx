import { isEmpty, map } from "lodash"
import { useRouter } from "next/navigation"
import queryString from "query-string"
import { useState } from "react"
import { faChevronDown, faChevronUp } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { ICategoryResponse } from "@/types/strapi"

type Props = {
  category: ICategoryResponse
}
export const CategoryChild = ({ category }: Props) => {
  const [visible, setVisible] = useState(true)
  const router = useRouter()

  const changePage = (name: string) => {
    router.push(
      `/search/offer-search?${queryString.stringify({
        keyword: name,
      })}`
    )
  }

  return (
    <div className="p-2 rounded-xl bg-white">
      <div className="flex justify-between items-center">
        <span
          className="text-gray_900 font-medium text-xs"
          onClick={() => {
            changePage(category?.attributes?.keyword || category?.attributes?.name)
          }}
        >
          {category?.attributes?.name}
        </span>
        {!isEmpty(category?.children) && <FontAwesomeIcon onClick={() => setVisible(!visible)} icon={visible ? faChevronUp : faChevronDown} className="text-gray_600 text-xs" />}
      </div>
      {visible && !isEmpty(category?.children) && (
        <div className="flex flex-wrap gap-2 mt-[10px]">
          {map(category.children, ({ attributes: { name, keyword } }) => (
            <span
              className="text-xs text-gray_700"
              onClick={() => {
                changePage(keyword || name)
              }}
            >
              {name}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
