import { CategoryList } from "../sections/CategoryList"
import Header from "../sections/Header"
import { ICategoryResponse, StrapiResponse } from "@/types/strapi"

type Props = {
  categoriesResponse: StrapiResponse<ICategoryResponse>
}

export const CategoryContainer = ({ categoriesResponse }: Props) => {
  return (
    <div className="h-screen overflow-y-hidden flex flex-col overscroll-y-none bg-gray_50">
      <Header title="Danh mục sản phẩm" />
      <CategoryList categories={categoriesResponse.data} />
    </div>
  )
}
