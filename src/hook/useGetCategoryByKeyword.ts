import { useCallback } from "react"
import { ProductApi } from "@api/Client/ProductApi"
import { useQuery } from "@tanstack/react-query"

export const useGetCategoryByKeyword = (categoryName: string) => {
  const fetcher = useCallback(async () => {
    const rs = await ProductApi.getCategories(categoryName)
    return rs.data
  }, [categoryName])

  const fn = useQuery({
    queryKey: ["useGetCategories", categoryName],
    queryFn: fetcher,
    refetchOnWindowFocus: false,
    retry: false,
    enabled: !!categoryName && categoryName !== "",
  })
  return {
    ...fn,
  }
}
