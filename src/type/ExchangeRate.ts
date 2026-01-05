export interface ExchangeRate {
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
  id: number
  base: string
  code: string
  exchange: string
  rate: number
  validFrom: string
  validTo: string
  staff: {
    authorities: any
    avatar: string
    email: string
    fullname: string
    id: number
    nickname: string
    phone: string
    username: string
  }
  status: string
}
