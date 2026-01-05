import { SearchResultSection } from "../image-search/season/SearchResultSection"
import { Metadata } from "next"
import React from "react"
import { appConfig } from "@config/app"
import { UploadImageApi } from "@/api/Server/UploadImage"
import { SearchHeaderDesktop } from "@/component/SearchHeaderDesktop"
import { isLogged } from "@/middleware/checkLogin"

type Props = {
  params: { slug: string }
  searchParams: { imageId: string; imageAddress?: string }
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Tìm kiếm sản phẩm bằng hình ảnh trên SaboMall",
    description: "Tìm kiếm sản phẩm bằng hình ảnh trên SaboMall",
    keywords: "",
    metadataBase: new URL(appConfig.appUrl),
    openGraph: {
      title: "Tìm kiếm sản phẩm bằng hình ảnh trên SaboMall",
      description: "Tìm kiếm sản phẩm bằng hình ảnh trên SaboMall",
      url: new URL(appConfig.appUrl),
      images: [],
    },
    twitter: {
      title: "Tìm kiếm sản phẩm bằng hình ảnh trên SaboMall",
      description: "Tìm kiếm sản phẩm bằng hình ảnh trên SaboMall",
      images: [],
    },
    alternates: {
      canonical: "https://m.sabomall.com/search/image-search",
    },
  }
}

const SearchScreen = async (props: Props) => {
  const { logged } = await isLogged()

  const serverGetUrl = async (str: string) => {
    "use server"
    try {
      const response = await fetch(str, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        // This will activate the closest `error.js` Error Boundary
        throw new Error("Failed to fetch data")
      }
      const data = await response.text()
      return data
    } catch (error) {
      return error
    }
  }
  let imgBg = ""
  if (props.searchParams.imageAddress) {
    imgBg = props.searchParams.imageAddress
  } else {
    try {
      const { data } = await UploadImageApi.getImageUpload(props.searchParams.imageId)
      imgBg = data?.imageUrl
    } catch (error) {
      imgBg = ""
      return error
    }
    
  }

  return (
    <div className="h-screen overflow-hidden overscroll-none bg-[#e4f4eb]">
      <div className="hidden md:block">
        <SearchHeaderDesktop serverGetUrl={serverGetUrl} logged={logged} />
      </div>
      <SearchResultSection imgBg={imgBg} />
    </div>
  )
}

export default SearchScreen
