import { MetadataRoute } from "next"
import { CampaignApi } from "@/api/Server/CampaignApi"
import { CategoryApi } from "@/api/Server/Categories"
import { ProductRecommendsApi } from "@/api/Server/ProductRecommendsApi"
import { appConfig } from "@/config/app"

const fetchCampaigns = async () => {
  try {
    const { data } = await CampaignApi.getCampaigns()
    return data
  } catch (error) {
    return []
  }
}

const fetchCategories: () => Promise<any[]> = async () => {
  const { data } = await CategoryApi.getCategories()
  return data || []
}

const fetchProductRecommends = async () => {
  const { data } = await ProductRecommendsApi.getProductRecommends()
  return data || []
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [campaigns, categories, recommendProducts] = await Promise.all([fetchCampaigns(), fetchCategories(), fetchProductRecommends()])

  const generateMoreProductKeys = [...recommendProducts, ...campaigns].map((ele) => ({ type: "more", ...ele }))
  const generateCategoryKeys = [...categories.map((ele) => ({ type: "cate", ...ele }))]

  return generateMoreProductKeys.concat(generateCategoryKeys).map((data: { [key: string]: any }) => ({
    url: `${appConfig.appUrl}/sitemap/${data.type === "more" ? "campaign" : "category"}/${encodeURIComponent(data?.code || data?.name)}${
      data.type !== "more" ? `?keyword=${encodeURIComponent(data.name)}` : ""
    }`,
    lastModified: data?.modifiedAt || new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }))
}
