"use client"

import { Filter } from "../components/Filter"
import { SectionAllProducts } from "../sections/SectionAllProducts"
import { SectionHeader } from "../sections/SectionHeader"
import { SectionSellingProducts } from "../sections/SectionSellingProducts"
import { Tabs, TabsProps } from "antd"
import { useSearchParams } from "next/navigation"
import { FC, useEffect, useState } from "react"
import styled from "styled-components"
import { SectionShopInfo } from "@app/shop/[id]/sections/SectionShopInfo"
import useQueryParams from "@/hook/useQueryParams"
import { TSupplier } from "@/type/Search"

export const CustomizeTabs = styled(Tabs)`
  .ant-tabs-nav-operations {
    display: none !important;
  }
  .ant-tabs-tab {
    padding: 16px !important;
    text-align: center;
    flex: 1;
    display: flex;
    justify-content: center;
  }
  .ant-tabs-nav-list {
    flex: 1;
  }
  .ant-tabs-nav {
    margin-bottom: 8px;
  }
  .ant-tabs-tab-active {
    .ant-tabs-tab-btn {
      div {
        color: #ff4000 !important;
      }
    }
    .ant-badge-count {
      background: #ff4000 !important;
    }
  }
`

type Props = {
  supplier: TSupplier
}

export const ShopContainer: FC<Props> = ({ supplier }) => {
  const [tab, setTab] = useState("selling")
  const searchParams = useSearchParams()
  const { setQueryParams } = useQueryParams()
  const [keyword, setKeyword] = useState<string | undefined>(undefined)

  const items: TabsProps["items"] = [
    {
      key: "selling",
      label: "Bán chạy",
      children: (
        <div className=" ">
          <Filter tab={tab} keyword={keyword} setKeyword={setKeyword} />
        </div>
      ),
    },
    {
      key: "all",
      label: "Sản phẩm của shop",
      children: (
        <>
          <Filter tab={tab} keyword={keyword} setKeyword={setKeyword} />
        </>
      ),
    },
  ]

  useEffect(() => {
    setTab(searchParams.get("tab") || "selling")
  }, [searchParams, setTab])

  const onChange = (tab: string) => {
    setKeyword("")
    setQueryParams({
      tab,
    })
  }

  return (
    <div className="md:bg-[#e6f0ec]">
      <div className="bg-gray_50 md:bg-[#e6f0ec] container mx-auto">
        <div className="bg-white md:rounded-md">
          <SectionHeader />
          <SectionShopInfo supplier={supplier} />
        </div>

        <div className="hidden md:block">
          <div className="bg-white mt-3 pt-3 rounded-md">
            <p className="pl-3 mt-0 md:text-lg">SẢN PHẨM BÁN CHẠY</p>
            <SectionSellingProducts />
          </div>
          <div className="bg-white mt-3 pt-3 rounded-md">
            <p className="pl-3 mt-0 md:text-lg">SẢN PHẨM CỦA SHOP</p>
            <SectionAllProducts />
          </div>
        </div>

        <div className="bg-white mt-3 md:hidden">
          <CustomizeTabs activeKey={tab} onChange={onChange} className="" items={items} />
        </div>
        <div className="bg-white md:hidden">
          {tab === "selling" && <SectionSellingProducts />}
          {tab === "all" && <SectionAllProducts />}
        </div>
      </div>
    </div>
  )
}
