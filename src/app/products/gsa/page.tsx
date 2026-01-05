"use client"

import { Header } from "./Header"
import { Spin, Tabs } from "antd"
import classNames from "classnames"
import { compact, filter, find, get, isEmpty, isNil, last, map } from "lodash"
import { useRouter, useSearchParams } from "next/navigation"
import queryString from "query-string"
import { useEffect, useState } from "react"
import { CategoryApi } from "@/api/Client/Categories"
import { ItemProductGsa } from "@/component/ItemProduct/ItemProductGsa"
import { useGetCategoriesStore } from "@/hook/useCategories"
import { useQueryGetProductGsa } from "@/hook/useProduct"
import { TCategoryPartner } from "@/type/EIInformation"
import { TProductGsaRankType } from "@/type/Home"
import SelectCategory from "@/component/SelectCategories"
import { css } from "@emotion/css"
import { ProductListSkeleton } from "@/app/(home)/section/ProductListSkeleton"
import CategoryDrawer from "@/app/(home)/section/GsaSection/CategoryDrawer"
import { SearchHeaderDesktop } from "@/component/SearchHeaderDesktop"
import { useAppStore } from "@/stores/appStore"

type TListTab = {
  key: TProductGsaRankType
  title: string
  filter: TCategoryPartner[]
}

const ProductGsa = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [tab, setTab] = useState<TProductGsaRankType>((searchParams.get("rankType") as TProductGsaRankType) || "anchorHot")
  const [isOpenDrawer, setIsOpenDrawer] = useState(false)
  const [categoryDefault, setCategoryDefault] = useState<TCategoryPartner>({} as TCategoryPartner)
  const [list, setList] = useState<TListTab[]>([
    {
      key: "anchorHot",
      title: "Sản phẩm hot 1688",
      filter: [],
    },
    {
      key: "anchorNew",
      title: "Sản phẩm mới nổi 1688 ",
      filter: [],
    },
    {
      key: "anchorRecommend",
      title: "Sản phẩm gợi ý 1688",
      filter: [],
    },
    {
      key: "VNHot",
      title: "Sản phẩm bán chạy tại Việt Nam",
      filter: [],
    },
    {
      key: "VNTrend",
      title: "Sản phẩm xu hướng tại Việt Nam",
      filter: [],
    },
  ])
  const [isSelected, setIsSelected] = useState<boolean>(false)

  const { data: dataCategory, isLoading: isLoadingCategory, refetch } = useGetCategoriesStore()

  const [catId, setCatId] = useState<string | number | undefined>(get(last(getFilterTab(list)), "categoryId") || searchParams.get("categoryId1") || get(dataCategory, "0.categoryId"))

  const { data: dataProduct, isLoading: isLoadingProduct } = useQueryGetProductGsa(
    {
      categoryId: catId,
      rankType: tab,
      isSelected
    },
    true
  )
  const  interestedStore = useAppStore(state => state.interested)

  useEffect(() => {
    if (interestedStore) {
      refetch()
    }
    // eslint-disable-next-line
  }, [interestedStore])

  useEffect(() => {
    if (dataCategory?.length) {
      setIsSelected(true)
    }
  }, [dataCategory])

  useEffect(() => {
    async function getInitialSelect() {
      const categoryId1 = searchParams.get("categoryId1")
      const categoryId2 = searchParams.get("categoryId2")
      const categoryId3 = searchParams.get("categoryId3")
      const categoryDefaultParam = searchParams.get("categoryDefault")

      const categoryItem1 = find(dataCategory, { categoryId: Number(categoryId1) })
      let categoryItem2: TCategoryPartner | undefined
      let categoryItem3: TCategoryPartner | undefined
      setCategoryDefault(find(dataCategory, { categoryId: Number(categoryDefaultParam) }) || ({} as TCategoryPartner))
      if (!isNil(categoryId1)) {
        const data = await getListCategory(categoryId1)
        categoryItem2 = find(data, { categoryId: Number(categoryId2) })
        const compactChildren = filter(compact(categoryItem2?.children), (item) => !isEmpty(item))

        if (categoryItem2 && !isEmpty(compactChildren)) {
          categoryItem3 = find(compactChildren, { categoryId: Number(categoryId3) })
        }
      }

      setList((prev) =>
        map(prev, (item) => {
          if (item.key === tab) {
            item.filter = compact([categoryItem1, categoryItem2, categoryItem3]) as TCategoryPartner[]
          }
          return item
        })
      )
    }
    getInitialSelect()
  }, [dataCategory, searchParams, tab])

  const onOpenDrawer = () => {
    setIsOpenDrawer(true)
  }

  const onCloseDrawer = (value?: TCategoryPartner[]) => {
    setList((prev) =>
      prev.map((item) => {
        if (item.key === tab && value) {
          item.filter = value
        }
        return item
      })
    )

    const categoryId1 = get(value, "0.categoryId")
    const categoryId2 = get(value, "1.categoryId")
    const categoryId3 = get(value, "2.categoryId")

    router.push(
      `/products/gsa?${queryString.stringify({
        rankType: tab,
        categoryId1,
        categoryId2,
        categoryId3,
        categoryDefault: searchParams.get("categoryDefault"),
      })}`
    )

    setIsOpenDrawer(false)
  }

  const onChangeTab = (activeKey: TProductGsaRankType) => {
    router.push(`/products/gsa?rankType=${activeKey}`)

    setTab(activeKey as TProductGsaRankType)
  }

  function getFilterTab(list: TListTab[]) {
    return get(find(list, { key: tab }), "filter")
  }

  async function getListCategory(parentId: string) {
    const response = await CategoryApi.getCategoriesPartner({
      parentId,
      marketPlace: "1688",
    })
    return response.data
  }

  const headerCard = css(`
    .ant-tabs-nav{
      margin-bottom: 0px;
    }
    .ant-tabs-nav::before{
      content: none;
    }
  `)

  return (
    <Spin spinning={isLoadingCategory || isLoadingProduct}>
      <div className={classNames("h-screen bg-[#e4f5eb] relative pt-[50px] md:pt-0", headerCard)}>
        <div className="md:hidden">
          <Header
            title={find(list, { key: tab })?.title || "Danh sách sản phẩm hot"}
            onFilter={onOpenDrawer}
            hasFilter={!isEmpty(getFilterTab(list))}
            onBack={() => {
              window.location.href = "/"
            }}
          />
        </div>
        <div className="hidden md:block">
          <SearchHeaderDesktop />
        </div>
        <div className="bg-[#e4f5eb] p-2">
          <div className="bg-white px-2 pb-2 rounded-lg">
            <div className="flex justify-between items-center border border-b-[#f0f0f0] border-t-white  border-l-white border-r-white">
              <div>
                <Tabs activeKey={tab} onChange={(activeKey) => onChangeTab(activeKey as TProductGsaRankType)} className="[&_.ant-tabs-nav-wrap]:bg-white flex-1 [&_.ant-tabs-tab]:px-4 [&_.ant-tabs-tab]:mx-0">
                  {map(list, (item) => (
                    <Tabs.TabPane tab={item.title} key={item.key}></Tabs.TabPane>
                  ))}
                </Tabs>
              </div>
            </div>
            <div className="hidden md:block">
              <SelectCategory setCatId={setCatId} setIsSelected={setIsSelected}/>
            </div>
            {!isEmpty(dataProduct) && (
              <div className="grid gap-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
                {map(dataProduct, (e, index) => {
                  return <ItemProductGsa data={e} index={index} classNameItem="w-full" target="_blank" key={e.itemId} />
                })}
              </div>
            )}
            {isLoadingProduct && <ProductListSkeleton columns={1} colSpans={[]} />}
            {!isLoadingProduct && !isLoadingCategory && isEmpty(dataProduct) && (
              <div className="w-full flex flex-col justify-center items-center py-4">
                <img className="w-[232px] object-contain" src={"/img/home/empty.svg"} alt="empty" />
                <span className="text-gray_600 -mt-10 text-[12px]">Không có sản phẩm nào!!!</span>
              </div>
            )}
          </div>
        </div>
      </div>
      {isOpenDrawer && <CategoryDrawer onCloseDrawer={onCloseDrawer} categorySelected={getFilterTab(list) || []} categoryDefault={categoryDefault} />}
    </Spin>
  )
}

export default ProductGsa
