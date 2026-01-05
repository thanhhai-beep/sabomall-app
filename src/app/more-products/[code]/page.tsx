import ContainerMoreProducts from "./container"
import { Metadata } from "next"
import React from "react"
import { ProductApi } from "@api/Server/ProductApi"
import { appConfig } from "@config/app"
import { IProductRecommendParams, IProductRecommendResponse } from "@type/Product"

type Props = {
  params: any
  searchParams: object | any
}

const getProductRecommend = async (code: string, params: IProductRecommendParams) => {
  if (code) {
    return ProductApi.getProductRecommends({ code, params: { ...params } })
  }
}

export async function generateMetadata({ searchParams, params }: Props): Promise<Metadata> {
  const response = await getProductRecommend(params?.code, {
    type: searchParams?.type,
    offset: 0,
    limit: 16,
  })
  const productRecommends = response?.data || ({} as IProductRecommendResponse)
  const title = `${productRecommends?.name} - Sabomall`
  return {
    title,
    keywords: productRecommends?.name?.toLowerCase(),
    description: title.toLowerCase(),
    metadataBase: new URL(appConfig.appUrl),
    openGraph: {
      title: title.toLowerCase(),
      description: title.toLowerCase(),
      images: [productRecommends.image],
    },
    twitter: {
      title: title.toLowerCase(),
      description: title.toLowerCase(),
      images: [productRecommends.image],
    },
    alternates: {
      canonical: "https://m.sabomall.com/more-products/" + params?.code,
    },
  }
}

export default async function IndexScreenMoreProducts() {
  return <ContainerMoreProducts />
}
