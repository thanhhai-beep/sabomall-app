import { cloneDeep, keyBy } from "lodash"
import { useCallback, useMemo } from "react"
import { ICategoryResponse } from "@/types/strapi"

export const useMapCategories = (categories: ICategoryResponse[]) => {
  const dataClone = useMemo(() => cloneDeep(categories), [categories])
  const buildCategoryTree = useCallback((categories: ICategoryResponse[]): ICategoryResponse[] => {
    const categoryMap = keyBy(categories, "id")
    const categoryTree: ICategoryResponse[] = []

    categories.forEach((category) => {
      const parentId = category.attributes.parent?.data?.length > 0 ? category.attributes.parent?.data?.[0]?.id : null
      const parentCategory = parentId ? categoryMap[parentId] : null

      if (parentCategory) {
        if (!parentCategory.children) {
          parentCategory.children = []
        }
        parentCategory.children.push(category)
      } else {
        categoryTree.push(category)
      }
    })
    return categoryTree
  }, [])

  const newCategories = useMemo(() => {
    return buildCategoryTree(dataClone)
  }, [dataClone, buildCategoryTree])

  return {
    categories: newCategories,
  }
}
