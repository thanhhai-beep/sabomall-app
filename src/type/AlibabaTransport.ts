export interface AlibabaTransportView {
  logisticsId: string
  trackingNumber: string
  logisticsBillNo: string
  logisticsCompanyName: string
  logisticsCompanyNo: string
  logisticsSteps: LogisticsStep[]
}

export interface LogisticsStep {
  acceptTime: string
  remark: string
}

export interface AlibabaMilestoneView {
  id: string
  tenant: string
  code: string
  name: string
  description: string[]
  position: number
}
