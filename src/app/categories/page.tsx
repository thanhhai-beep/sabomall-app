import { CategoryContainer } from "./container"
import { StrapiService } from "@/api/Client/Strapi"

export default async function CategoryPage() {
  const [categoriesResponse] = await Promise.all([
    StrapiService.getCategoriesStrapi({
      sort: "id",
      "pagination[pageSize]": 1000,
      populate: "*",
    }),
  ])

  return <CategoryContainer categoriesResponse={categoriesResponse?.data} />
}
