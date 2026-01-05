import { message } from "antd"
import { PolicyApi } from "@api/Client/PolicyApi"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

export const useUpdatePolicy = () => {
  return useMutation({
    mutationKey: ["policy.update"],
    mutationFn: () => PolicyApi.updatePolicy(),
    onError: (errors: any) => {
      message.error(errors?.response?.data?.message || "Thất bại")
    },
  })
}

export const useUpdatePolicyShowMandate = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ["policy.updateShowMandate"],
    mutationFn: (data: boolean) => PolicyApi.updatePolicyShowMandate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policy.showMandate"] })
    },
    onError: (errors: any) => {
      message.error(errors?.response?.data?.message || "Thất bại")
    },
  })
}

export const useGetPolicyShowMandate = () => {
  return useQuery({
    queryKey: ["policy.showMandate"],
    queryFn: () => PolicyApi.getPolicyShowMandate(),
  })
}
