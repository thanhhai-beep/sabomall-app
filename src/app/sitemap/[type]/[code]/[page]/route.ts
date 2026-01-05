import { appConfig } from "@/config/app"
import { IProduct } from "@/type/Product"
import { parseQueryStringToObject, removeVietnameseAccents } from "@/util/Common"
import { convertJSONtoSitemapXML } from "@/util/help"

export async function GET(request: Request, { params }: { params: { [key: string]: string } }) {
  const { searchParams } = new URL(request.url)
  const { type, code, page } = params

  const fetchProductsRecommmend = async () => {
    try {
      const response = await fetch(`${appConfig.apiUrl}/product-recommends/${code}?type=recommend&offset=${+page * 20}&limit=20`, {
        headers: {
          "X-tenant": appConfig.tenant ?? "",
        },
      })
      return response.json()
    } catch (error) {
      return []
    }
  }

  const fetchProductByCategory = async () => {
    try {
      const res = await fetch(`${appConfig.apiUrl}/search?keyword=${decodeURIComponent(searchParams.get("keyword") || "")}&page=${page}&size=50`, {
        headers: {
          "X-tenant": appConfig.tenant ?? "",
        },
      })
      return res.json()
    } catch (error) {
      return []
    }
  }

  try {
    let dataSource = []
    if (type === "campaign") {
      const res = await fetchProductsRecommmend()
      dataSource = res.products
    } else {
      dataSource = await fetchProductByCategory()
    }

    const sitemapJSON = dataSource.map((product: IProduct) => ({
      loc: `${appConfig.appUrl}/products/${encodeURIComponent(removeVietnameseAccents(product?.name))}-u.${product?.oid || parseQueryStringToObject(product?.url || "")}`,
      lastmod: new Date().toISOString(),
      changefreq: "daily",
      priority: 0.7,
    }))

    return new Response(convertJSONtoSitemapXML(sitemapJSON), {
      headers: {
        "Content-Type": "application/xml",
      },
    })
    //
  } catch (error) {
    return Response.json([])
  }
}
