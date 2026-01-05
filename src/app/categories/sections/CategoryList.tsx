"use client"

import { useMapCategories } from "../hooks"
import { CategoryChild } from "./CategoryChild"
import classNames from "classnames"
import { find, first, get, map } from "lodash"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { ICategoryResponse } from "@/types/strapi"

type Props = {
  categories: ICategoryResponse[]
}

export const CategoryList = ({ categories }: Props) => {
  const { categories: categoryList } = useMapCategories(categories)
  const [activeCategoryList, setActiveCategoryList] = useState<ICategoryResponse[]>([])
  const searchParams = useSearchParams()
  const [activeCategory, setActiveCategory] = useState<number>()

  useEffect(() => {
    const newState = find(categoryList, { id: searchParams.get("active") ? Number(searchParams.get("active")) : first(categoryList)?.id })?.children || []
    setActiveCategoryList(newState)
  }, [categoryList, searchParams])

  useEffect(() => {
    let id = first(categoryList)?.id
    if (searchParams.get("active")) {
      id = Number(searchParams.get("active"))
    }
    setActiveCategory(id)
  }, [categoryList, searchParams])

  return (
    <div className="flex gap-2 mt-[50px]">
      <div className="w-[30%] h-[calc(100vh-60px)] flex flex-col space-y-3 overflow-y-scroll no-scrollbar">
        {map(categoryList, (category, index) => (
          <div
            onClick={() => {
              setActiveCategoryList(category?.children || [])
              setActiveCategory(category?.id)
            }}
          >
            <div
              key={index}
              className={classNames(
                "w-full text-gray_900 py-2 text-center relative overflow-hidden",
                activeCategory === category?.id &&
                  "duration-75 text-primary font-medium bg-white before:absolute after:absolute before:w-0.5 before:h-[60%] before:rounded before:bg-primary before:left-0 before:top-1/2 before:translate-x-1/2 before:-translate-y-1/2  after:w-6 after:h-6 after:bg-gray_50 after:right-0 after:top-1/2 after:translate-x-1/2 after:-translate-y-1/2 after:rounded-full"
              )}
            >
              <img className="w-8 h-8 m-auto" src={get(category, "attributes.icon_mobile.data.attributes.url")} alt="" />
              <div className="text-[10px]">{category?.attributes?.name}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="w-[70%] h-[calc(100vh-60px)] flex flex-col space-y-3 mr-2 overflow-y-scroll no-scrollbar">
        {activeCategoryList?.length > 0 ? (
          map(activeCategoryList, (category, index) => {
            return <CategoryChild key={index} category={category} />
          })
        ) : (
          <div className="flex justify-center items-center bg-white p-4 rounded-lg text-xs">Không có danh mục nào</div>
        )}
      </div>
    </div>
  )
}
