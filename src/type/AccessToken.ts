export type AccessToken = {
  id?: string | null // optional string or null
  tenant: string // required string
  domain: string // required string
  publicDomain?: string | null // optional string or null
  username: string // required string
  mappedTenantId: string // required string
  mappedTenantCode: string // required string
  accessToken: string // required string
  expiresIn: number // required number
  outMemberId?: string | null // optional string or null
  alibabaPolicy: boolean // required boolean
  policyVersion?: string | null // optional string or null
  ref?: string | null // optional string or null
  createdAt?: string | null // optional Date or null
  createdBy?: string | null // optional string or null
  modifiedAt?: string | null // optional Date or null
  modifiedBy?: string | null // optional string or null
}
