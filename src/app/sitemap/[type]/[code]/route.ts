import { appConfig } from "@/config/app"
import { convertJSONtoSitemapXML } from "@/util/help"

export async function GET(request: Request, { params }: { params: { [key: string]: string } }) {
  const fetchRecomendProductsPageCountByKeyword = async (code: string = " ") => {
    try {
      const res = await fetch(`${appConfig.apiUrl}/product-recommends/${code}?type=recommend&offset=0&limit=20`, {
        headers: {
          "X-tenant": appConfig.tenant ?? "",
        },
      })
      const headers = res.headers
      return {
        headers,
      }
    } catch (error) {
      return {
        headers: undefined,
      }
    }
  }

  const fetchProductPageCountByCategoryName = async (keyword: string) => {
    try {
      const res = await fetch(`${appConfig.apiUrl}/search?keyword=${keyword}&page=0&size=50`, {
        headers: {
          "X-tenant": appConfig.tenant ?? "",
        },
      })
      return {
        headers: res.headers,
      }
    } catch (error) {
      return {
        headers: undefined,
      }
    }
  }

  const { type, code } = params
  const { searchParams } = new URL(request.url)

  const sitemapJson = []
  let pageCount: number = 0

  try {
    switch (type) {
      case "campaign":
        {
          const { headers } = await fetchRecomendProductsPageCountByKeyword(code)
          pageCount = Number(headers?.get("x-page-count") || 1)
        }
        break
      default: {
        const { headers } = await fetchProductPageCountByCategoryName(encodeURIComponent(searchParams.get("keyword") || ""))
        pageCount = Number(headers?.get("x-page-count") || 1)
      }
    }

    for (let i = 0; i < pageCount; i++) {
      sitemapJson.push({
        loc: `${appConfig.appUrl}/sitemap/${type}/${code}/${i}?keyword=${encodeURIComponent(searchParams.get("keyword") || "")}`,
        lastmod: new Date().toISOString(),
        changefreq: "daily",
        priority: 0.7,
      })
    }

    const sitemapXML = convertJSONtoSitemapXML(sitemapJson)
    return new Response(sitemapXML, {
      headers: {
        "Content-Type": "application/xml",
      },
    })
  } catch (error) {
    return Response.json([])
  }
}
