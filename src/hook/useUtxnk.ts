import { map } from "lodash"
import { useRouter } from "next/navigation"
import { useMutation, useQuery } from "@tanstack/react-query"
import { UtxnkApi } from "@/api/Client/UtxnkApi"
import { ICreateNormalOrder, IFormUtxnk } from "@/type/Utxnk"

export const useGetInfoItemUtxnk = () => {
  return useMutation({
    mutationKey: ["utxnk.getInfoItem"],
    mutationFn: async (data: { items: { itemId: string; skus: any }[] }) => {
      return await UtxnkApi.getInfoItemUtxnk(data)
    },
  })
}

export const useGetSupplierJoin = () =>
  useQuery({
    queryKey: ["utxnk.getSupplier"],
    queryFn: () => UtxnkApi.getSupplierJoin(),
  })

export const useUploadImage = () => {
  return useMutation({
    mutationKey: ["utxnk.uploadImage"],
    mutationFn: async (data: any) => {
      const formData = new FormData()
      for (let i = 0; i < data.length; i++) {
        formData.append("files", data[i])
      }
      return await UtxnkApi.uploadImageM26(formData)
    },
  })
}

export const useCreateUtxnkForm = () => {
  return useMutation({
    mutationKey: ["utxnk.createUtxnk"],
    mutationFn: async (data: IFormUtxnk) => {
      return await UtxnkApi.createUtxnkForm(data)
    },
  })
}

export const useCreateNormalOrder = () => {
  const router = useRouter()
  return useMutation({
    mutationKey: ["utxnk.createNormalOrder"],
    mutationFn: async (data: ICreateNormalOrder) => {
      return await UtxnkApi.createNormalOrder(data)
    },
    onSuccess: (rs: any) => {
      router.push(`/cart-confirm?drafts=${map(rs?.data?.orderViews, (e: any) => e.code).toString()}`)
    },
    onError: (error: any) => {
      console.log(error)
    },
  })
}
