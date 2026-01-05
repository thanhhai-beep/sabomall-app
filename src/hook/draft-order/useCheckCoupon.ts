import { useMutation } from "@tanstack/react-query"
import { DraftApi } from "@/api/Client/DraftApi"

type Arg = {
  code: string
}

export const useCheckCoupon = () => {
  const fetcher = async (arg: Arg) => {
    const rs = await DraftApi.checkCoupon(arg.code)
    return rs.data
  }

  const fn = useMutation({
    mutationKey: ["useCheckCoupon"],
    mutationFn: fetcher,
    retry: false,
  })
  return { ...fn }
}
