export interface ITenant {
  id: string
  domain: string
  code: string
  name: string
  description: string | null
  contact: string | null
  tenantConfig: {
    orderConfig: {
      depositPercentage: number[]
    }
  }
}
export interface ICustomerConfig {
  tenant: string
  customer: string
  addressId?: string
  typeTransportation?: string
  services?: string[]
  depositOnDemand?: number
  description: string
  subAddressId: string | null
  createdAt: string
  modifiedAt: string
}
