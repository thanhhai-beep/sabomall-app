import { TenantApi } from "@api/Client/TenantApi"
import { useQuery } from "@tanstack/react-query"

export const useGetTenantCurrentM1 = (enableOn?: boolean) =>
  useQuery({
    queryKey: ["tenant.current_m1"],
    queryFn: () => TenantApi.getTenantsCurrentM1(),
    enabled: enableOn,
  })
