import { Flex, Skeleton } from "antd"
import classNames from "classnames"
import { identity, isEmpty, map, pickBy, times } from "lodash"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import queryString from "query-string"
import React, { FC, useCallback, useEffect, useState } from "react"
import { Button } from "@component/DesignSystem/Basic"
import { Drawer } from "@component/DesignSystem/Basic/Drawer"
import { faBars } from "@fortawesome/pro-light-svg-icons"
import { faClose } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetCategoryByKeyword } from "@hook/useGetCategoryByKeyword"
import { ProductSearchRequestParam } from "@type/Search"

type Props = {
  searchQuery: ProductSearchRequestParam
}

export const CategorySection: FC<Props> = ({ searchQuery }) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [openDrawerCategories, setOpenDrawerCategories] = useState<boolean>(false)

  const { data: categories, isLoading: isLoadingCategories } = useGetCategoryByKeyword(searchQuery?.keyword || "")

  // const [listCategory, setListCategory] = useState<TSearchCategory[]>()

  // useEffect(() => {
  //   const list: TSearchCategory[] = []
  //   const getChildCategory = (categories: TSearchCategory[]) => {
  //     forEach(categories, (category) => {
  //       list.push(category)
  //       if (!isEmpty(category.child)) {
  //         getChildCategory(category.child)
  //       }
  //     })
  //   }
  //   getChildCategory(categories || [])
  //   setListCategory(list)
  // }, [categories])

  const isCategorySelected = useCallback((categoryId: number) => searchQuery.categoryId === categoryId, [searchQuery])

  const onSelectCategory = useCallback(
    (key: number) => {
      router.push(
        pathname +
          "?" +
          queryString.stringify(
            pickBy(
              {
                ...Object.fromEntries(searchParams.entries()),
                categoryId: searchQuery.categoryId === key ? undefined : key,
              },
              identity
            )
          )
      )
    },
    [pathname, router, searchParams, searchQuery]
  )

  useEffect(() => {
    openDrawerCategories ? document.body.classList.add("overflow-hidden") : document.body.classList.remove("overflow-hidden")
  }, [openDrawerCategories])

  return (
    (isLoadingCategories || !isEmpty(categories)) && (
      <div>
        <Flex align={"center"} className={"bg-white overflow-hidden px-2 gap-2"}>
          <div className="flex flex-row flex-1 overflow-x-scroll gap-4 no-scrollbar">
            {!isLoadingCategories
              ? map(categories, (category) => {
                  return (
                    <div
                      key={category?.categoryId}
                      className={classNames("text-xs whitespace-nowrap text-gray_600 leading-5", {
                        " text-primary": isCategorySelected(category.categoryId),
                      })}
                      onClick={() => onSelectCategory(category?.categoryId)}
                    >
                      {category?.translatedName}
                    </div>
                  )
                })
              : map(times(5), (index) => <Skeleton.Input key={index} active size={"small"} className={"rounded"} />)}
          </div>
          <FontAwesomeIcon icon={faBars} className={classNames("text-xl text-gray_700", searchQuery.categoryId && "text-primary")} onClick={() => setOpenDrawerCategories(true)} />
        </Flex>
        <Drawer
          open={openDrawerCategories}
          styles={{
            body: {
              padding: "16px 16px 32px 16px",
            },
          }}
          placement={"bottom"}
          onClose={() => setOpenDrawerCategories(false)}
        >
          <>
            <div className={"text-center relative mb-2"}>
              <div className={"text-[16px] font-semibold text-gray_900 mt-1"}>Danh mục</div>
              <FontAwesomeIcon className={"absolute top-[-2px] right-[-5px] text-base text-gray_600 w-5 h-5 "} icon={faClose} onClick={() => setOpenDrawerCategories(false)} />
            </div>
            <div className="flex overflow-y-scroll flex-wrap gap-4 max-h-[200px] h-full">
              {!isLoadingCategories ? (
                map(categories, (category) => {
                  return (
                    <div
                      key={category?.categoryId}
                      className={classNames("text-xs text-gray_600 leading-5", {
                        " text-primary": isCategorySelected(category.categoryId),
                      })}
                      onClick={() => {
                        onSelectCategory(category?.categoryId)
                        setOpenDrawerCategories(false)
                      }}
                    >
                      {category?.translatedName}
                    </div>
                  )
                })
              ) : (
                <Skeleton active round loading={isLoadingCategories} />
              )}
            </div>
            <Button title={"Đóng"} size={"large"} onClick={() => setOpenDrawerCategories(false)} className={"w-full mt-4 !text-base"} />
          </>
        </Drawer>
      </div>
    )
  )
}
