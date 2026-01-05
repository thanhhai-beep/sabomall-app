import { isEmpty } from "lodash"
import { useInfiniteQuery } from "@tanstack/react-query"
import { ProductApi } from "@/api/Client/ProductApi"
import { DataHomeProductSuggest } from "@/type/Home"

const fetcher = async (pageParam = 0) => {
  const rs = await ProductApi.productSuggest({
    page: pageParam,
    size: 24,
  })

  return {
    data: rs.data,
    pageNumber: Number(pageParam),
  }
}

export const useGetProductsSuggest = ({ initialData }: { initialData?: DataHomeProductSuggest }, enableOn?: boolean) => {
  const fn = useInfiniteQuery({
    queryKey: ["useGetProductsSuggest"],
    queryFn: ({ pageParam }) => fetcher(pageParam),
    initialPageParam: 0,
    initialData,
    refetchOnWindowFocus: false,
    enabled: enableOn,
    getNextPageParam: (lastPage: any) => {
      if (isEmpty(lastPage?.data)) {
        return undefined
      }
      return lastPage.pageNumber + 1
    },
  })

  return {
    ...fn,
  }
}
