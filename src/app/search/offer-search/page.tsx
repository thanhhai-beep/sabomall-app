import { Metadata } from "next"
import React from "react"
import { OfferSearchContainer } from "@app/search/offer-search/container"
import { appConfig } from "@config/app"
import { isLogged } from "@/middleware/checkLogin"

type MetaDataProps = {
  searchParams: { [key: string]: string | string[] | undefined }
}

function generateTitle(keyword?: string | string[]) {
  return keyword ? `Tìm kiếm sản phẩm ${keyword} trên SaboMall` : "Tìm kiếm sản phẩm trên SaboMall"
}

export async function generateMetadata({ searchParams }: MetaDataProps): Promise<Metadata> {
  return {
    title: generateTitle(searchParams?.keyword),
    description: generateTitle(searchParams?.keyword),
    keywords: searchParams?.keyword ? searchParams?.keyword : "",
    metadataBase: new URL(appConfig.appUrl),
    openGraph: {
      title: generateTitle(searchParams?.keyword),
      description: generateTitle(searchParams?.keyword),
      url: new URL(appConfig.appUrl),
      images: [],
    },
    twitter: {
      title: generateTitle(searchParams?.keyword),
      description: generateTitle(searchParams?.keyword),
      images: [],
    },
    alternates: {
      canonical: "https://m.sabomall.com/search/offer-search",
    },
  }
}

const SearchScreen = async () => {
  const loginResult = await isLogged()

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
  return <OfferSearchContainer isLogged={loginResult?.logged} serverGetUrl={serverGetUrl} />
}

export default SearchScreen
