import { useSearchParams } from "next/navigation"
import { useCallback } from "react"
import { FeedbackApi } from "@api/Client/FeedbackApi"
import { useMutation } from "@tanstack/react-query"

type TArgs = {
  onSuccess?: (arg: any) => void
  onError?: (err: any) => void
}

export const useSearchFeedback = (args?: TArgs) => {
  const searchParams = useSearchParams()
  const fetcher = useCallback(
    async (payload: any) => {
      const rs = await FeedbackApi.sendSearchFeedback({ ...payload, imageUrl: searchParams.get("imageUrl") || null, keyword: searchParams.get("keyword") || null })
      return rs.data
    },
    [searchParams]
  )

  const fn = useMutation({
    mutationKey: ["useSearchFeedback"],
    mutationFn: fetcher,
    retry: false,
    onSuccess: (rs: any) => {
      args?.onSuccess?.(rs)
    },
    onError: (err: any) => {
      args?.onError?.(err)
    },
  })
  return {
    ...fn,
  }
}
