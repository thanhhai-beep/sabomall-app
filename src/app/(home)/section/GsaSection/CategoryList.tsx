import BottomReset from "./BottomReset"
import CategoryLine from "./CategoryLine"
import { Spin } from "antd"
import { compact, filter, get, isEmpty, last, map } from "lodash"
import React, { useEffect, useState } from "react"
import { faAngleRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetCategoriesPartner } from "@/hook/useCategories"
import { TCategoryPartner } from "@/type/EIInformation"

type TCategoryListProps = { onCloseDrawer: (value?: TCategoryPartner[]) => void; categorySelectedList: TCategoryPartner[]; categoryDefault?: TCategoryPartner }

const CategoryList: React.FC<TCategoryListProps> = ({ onCloseDrawer, categorySelectedList, categoryDefault }) => {
  const [categories, setCategories] = useState<TCategoryPartner[]>([])
  const [categoriesSelect, setCategoriesSelect] = useState<TCategoryPartner[]>([])
  const [count, setCount] = useState(0)
  const { data: dataCategory, isLoading } = useGetCategoriesPartner(
    {
      marketPlace: "1688",
      parentId: get(last(categoriesSelect), "categoryId"),
    },
    isEmpty(get(last(categoriesSelect), "children"))
  )

  useEffect(() => {
    if (count < 2) {
      setCategories(dataCategory || [])
    }
  }, [dataCategory, count])

  useEffect(() => {
    setCategoriesSelect(categorySelectedList)
  }, [categorySelectedList])

  useEffect(() => {
    if (isLoading) {
      return
    }
    if (count === 1 && isEmpty(dataCategory)) {
      onCloseDrawer(categoriesSelect)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCategory, categoriesSelect, count, isLoading])

  const onSelectCategory = (value: TCategoryPartner) => {
    if (isLoading) return
    const newData = [...categoriesSelect]
    newData.push(value)

    const compactChildren = filter(compact(value.children), (item) => !isEmpty(item))

    if ((value?.children && isEmpty(compactChildren)) || (!value?.children && count > 0)) {
      onCloseDrawer(newData)
    } else {
      setCategories(compactChildren)
    }

    setCount(count + 1)
    setCategoriesSelect(newData)
  }

  const onReset = () => {
    onCloseDrawer(categoryDefault && !isEmpty(categoryDefault) ? [categoryDefault] : [])
  }

  const onApply = () => {
    onCloseDrawer(categoriesSelect)
  }
  return (
    <Spin spinning={isLoading}>
      <div className="h-96 no-scrollbar overflow-y-scroll pt-4 flex flex-col relative pb-14">
        <CategoryLine data={categoriesSelect} />
        <div className="flex-1">
          {map(categories, (item) => (
            <div className="rounded-2xl p-2 flex items-center justify-between hover:bg-gray_50" key={item.categoryId} onClick={() => onSelectCategory(item)}>
              <span className="leading-[22px] flex-1 text-left">{item.name}</span>
              <FontAwesomeIcon icon={faAngleRight} className="text-gray_600 text-[14px] h-[14px] w-[14px]" />
            </div>
          ))}
        </div>
        <BottomReset onReset={onReset} onApply={onApply} />
        {!isEmpty(categoriesSelect) && (
          <div
            className="text-primary leading-[22px] absolute right-2 top-2"
            onClick={() => {
              setCategoriesSelect([])
              setCount(0)
            }}
          >
            Thiết lập lại
          </div>
        )}
      </div>
    </Spin>
  )
}

export default CategoryList
