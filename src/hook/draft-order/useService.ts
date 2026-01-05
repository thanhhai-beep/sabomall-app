import { useQuery } from "@tanstack/react-query"
import { ServiceApi } from "@/api/Client/ServiceApi"
import { IServiceGroup } from "@/type/Service"

export const useServices = ({ servicesSelected }: { servicesSelected: string[] }) => {
  const serviceGroups: IServiceGroup[] = []
  let serviceGroupsSelected: IServiceGroup[] = []
  const { data } = useQuery({
    queryKey: ["campaigns-list"],
    queryFn: () => ServiceApi.getServices(),
    refetchOnWindowFocus: false,
  })
  const services = data?.data ?? []
  for (const service of services) {
    if (
      serviceGroups.filter((element) => element.code === service.serviceGroup!.code).length === 0 &&
      service.serviceGroup?.code !== "shipping_group" &&
      service.serviceGroup?.code !== "domestic_group" &&
      service.serviceGroup?.code !== "international_shipping_group" &&
      service.serviceGroup?.code !== "domestic_shipping_group" &&
      service.serviceGroup.required == false
    ) {
      if (service.serviceGroup === null) {
        serviceGroups.push({
          name: "Dịch vụ khác",
          code: "other",
          services: [],
          servicesOption: [],
        })
      } else {
        serviceGroups.push(service.serviceGroup!)
      }
    }
  }

  for (const serviceGroup of serviceGroups) {
    serviceGroup.services = []
    serviceGroup.servicesOption = []
    for (const service of services) {
      if (service.serviceGroup === null) {
        if (serviceGroup.code === "other") {
          serviceGroup.services.push(service)
        }
      } else {
        if (service.serviceGroup!.code === serviceGroup.code && servicesSelected.filter((element) => element === service.code).length > 0) {
          serviceGroup.services.push(service)
        }
        if (service.serviceGroup!.code === serviceGroup.code) {
          if (service.onlyStaff == false) {
            serviceGroup.servicesOption.push(service)
          }
        }
      }
    }
  }
  serviceGroupsSelected = serviceGroups.filter((e) => (e.services?.length ?? 0) > 0)

  return { serviceGroups, services: data?.data, serviceGroupsSelected }
}
