import { message } from "antd"
import { useCallback } from "react"
import { AddressApi } from "@api/Client/AddressApi"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { AddressCreateCommand } from "@type/Address"

export const useGetListAddress = (enable?: boolean) => {
  return useQuery({
    queryKey: ["address-list"],
    queryFn: async () => {
      return await AddressApi.getListAddresses()
    },
    enabled: enable,
    refetchOnWindowFocus: false,
  })
}

export const useGetListCountry = () => {
  return useQuery({
    queryKey: ["country.list"],
    queryFn: async () => {
      return await AddressApi.getLocation({ type: "COUNTRY", size: 1000 })
    },
  })
}

export const useGetListLocation = (parentCode: string, enableOn: boolean) => {
  return useQuery({
    queryKey: ["location.list", parentCode],
    queryFn: async () => {
      return await AddressApi.getLocation({ parent: parentCode, size: 1000, page: 0 })
    },
    enabled: enableOn,
  })
}

export const useGetDetailAddress = (id: any, enableOn: boolean) => {
  return useQuery({
    queryKey: ["address.detail", id],
    queryFn: async () => {
      return await AddressApi.getDetailAddress(id)
    },
    enabled: enableOn,
  })
}

export const useCreateAddress = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["address.create"],
    mutationFn: (data: { body: AddressCreateCommand }) => AddressApi.createAddress(data.body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["address.list"] })
    },
    onError: (errors: any) => {
      message.error(errors?.response?.data?.title || "Thất bại")
    },
  })
}

export const useUpdateAddressDetail = (id: any) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["address.update"],
    mutationFn: (data: { body: AddressCreateCommand }) => AddressApi.editAddress(id, data.body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["address.detail", id] })
    },
    onError: (errors: any) => {
      message.error(errors?.response?.data?.detail || "Thất bại")
    },
  })
}

export const useDeleteAddress = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["address.delete"],
    mutationFn: (data: { id: any }) => AddressApi.deleteAddress(data.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["address.list"] })
    },
    onError: (errors: any) => {
      message.error(errors?.response?.data?.detail || "Thất bại")
    },
  })
}

export const useGetConfigLocation = (enable?: boolean) => {
  const fetcher = useCallback(async () => {
    const rs = await AddressApi.getConfigLocation()
    return rs.data as any
  }, [])

  const fn = useQuery({
    queryKey: ["useGetConfigLocation"],
    queryFn: fetcher,
    refetchOnWindowFocus: false,
    retry: false,
    enabled: enable,
  })

  return {
    ...fn,
  }
}
