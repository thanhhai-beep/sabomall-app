import axios from "axios"
import { useMutation } from "@tanstack/react-query"

type Arg = {
  data: {
    supplier: string
    supplierId: string
  }[]
}

export const useTranslateMutation = () => {
  const fetcher = async (arg: Arg) => {
    const rs = await axios.post("/api/translate", {
      ...arg.data,
    })
    return rs.data as {
      supplier?: string
      supplierId?: string
      translated?: string
    }[]
  }

  const fn = useMutation({
    mutationKey: ["useTranslateMutation"],
    mutationFn: fetcher,
    retry: false,
  })
  return { ...fn }
}
