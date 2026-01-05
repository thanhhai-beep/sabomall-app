export interface IService {
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
  code: string
  name: string
  description: string
  position: number
  requires: any[]
  dependencies: any[]
  excludes: any[]
  serviceGroup: IServiceGroup
  shippingClass?: IShippingClass
  defaultApplied: boolean
  needApprove: boolean
  shipping: boolean
  approved: any
  serviceInfo: string
  language: {
    name: {
      vi: string
    }
    description: { vi: string }
    serviceInfo: { vi: string }
  }
  alias?: string
  dimensionWeightConversion: number
  requireGroups?: any[]
  excludeGroups?: any[]
  onlyStaff: boolean
  group: any
  calculateMode: string
}

export interface IServiceGroup {
  createdAt?: string
  createdBy?: string
  modifiedAt?: string
  modifiedBy?: string
  id?: number
  code: string
  name: string
  services?: IService[]
  servicesOption?: IService[]
  description?: string
  position?: number
  single?: boolean
  required?: boolean
  language?: {
    name?: {
      vi?: string
    }
    description?: { vi?: string }
  }
}
export interface IShippingClass {
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
  id: number
  code: string
  name: string
  description: string
  position: any
  calculatedByFormula: boolean
  preferredWarehouse: any
  language: {
    name: {
      vi: string
    }
    description: { vi: string }
  }
}
