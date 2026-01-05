import { AddressCreateCommand, AddressView, LocationCriteria } from "@type/Address"
import { apiClient, apiM1Client } from "@util/Api/Client"

const getLocation = (criteria: LocationCriteria) =>
  apiM1Client.get(`/locations`, {
    params: criteria,
  })

const getListAddresses = () =>
  apiM1Client.get<AddressView[]>("/customer/addresses", {
    params: {
      page: 0,
      size: 100,
      sort: "defaultAddress:desc,createdAt:desc",
    },
  })

const getConfigLocation = () => {
  return apiClient.get(`orders/config-location`)
}

const createAddress = (payload: AddressCreateCommand) => apiM1Client.post(`/customer/addresses`, payload)

const editAddress = (id: string | number, payload: AddressCreateCommand | any) => apiM1Client.patch(`/customer/addresses/${id}`, payload)

const getDetailAddress = (id: string | number) => apiM1Client.get(`/customer/addresses/${id}`)

const deleteAddress = (id: string | number) => apiM1Client.delete(`/customer/addresses/${id}`)

export const AddressApi = {
  getListAddresses,
  getLocation,
  createAddress,
  editAddress,
  getDetailAddress,
  deleteAddress,
  getConfigLocation,
}
