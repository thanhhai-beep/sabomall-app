import { MetadataRoute } from "next"
import { appConfig } from "@config/app"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/"],
      disallow: "/private/",
    },
    sitemap: [`${appConfig.appUrl}/sitemap.xml`, `${appConfig.webUrl}/sitemap.xml`, `https://m.sabomall.com/sitemap.xml`, `https://dev.m.sabomall.com/sitemap.xml`],
  }
}
