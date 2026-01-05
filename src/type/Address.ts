export interface AddressCreateCommand {
  fullname: string
  addressName?: string
  location: string
  detail: string
  note?: string
  phone: string | any
  defaultAddress?: boolean
  id?: string | number
  country?: string
}

export interface AddressView {
  addressName: string
  createdAt: string
  createdBy: string
  defaultAddress: boolean
  detail: string
  fullname: string
  id: number | string
  location: LocationView
  modifiedAt: string
  modifiedBy: string
  note: string
  phone: string
  temporaryDisplay?: any
}

export interface LocationView {
  code: string
  createdAt: string
  createdBy: string
  description: string
  display: string
  id: string
  language: string
  modifiedAt: string
  modifiedBy: string
  name: string
  parent?: LocationView
  position: number
  type: string
}

export interface CommonCriteria {
  page?: number
  size?: number
  sort?: string
  [key: string]: any
}

export interface LocationCriteria extends CommonCriteria {
  type?: "WARD" | "PROVINCE" | "DISTRICT" | "COUNTRY"
  parent?: string | number
}
