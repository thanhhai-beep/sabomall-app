export type TReason = {
  code: string
  name: string
  project: string
  tenant: string
}

export type TSolution = {
  code: string
  name: string
  project: string
  tenant: string
  subject: string
}

export type TTicket = {
  code: string
  name: string
  description: string
}

export type TTicketCreate = {
  description?: string
  notReceived?: string
  images?: string | undefined
  relatedOrder: string
  relatedProduct?: string
  suggest?: string
}

export interface TicketQueryAll {
  publicStates?: any
  code?: string
  relatedOrder?: string
  solutionCode?: any
  createdAtFrom?: string
  createdAtTo?: string
  page?: number
  size?: number
  sort?: string
}

export interface ITicket {
  id: string
  tenant: string
  project: string
  code: string
  name: string
  description?: string
  relatedOrder: string
  relatedProduct?: string
  archived: boolean
  totalRefund?: number
  ticketType: string
  solutionView: SolutionView
  publicStateNewView: PublicStateNewView
  createdAt: string
  createdBy: string
}

export interface SolutionView {
  tenant: string
  project: string
  subject: string
  code: string
  name: string
}

export interface PublicStateNewView {
  id: string
  tenant: string
  code: string
  name: string
  description: string
  color: string
  sort: number
  lastState: boolean
}

export interface StatusTicket {
  id: string
  tenant: string
  code: string
  name: string
  description: string
  color: string
  sort: number
  lastState: boolean
}

export interface SolutionTicket {
  tenant: string
  project: string
  subject: string
  code: string
  name: string
}
export type TicketDetailView = {
  id: string
  tenant: string
  project: string
  code: string
  name: string
  description: string
  relatedOrder: string
  relatedProduct: any
  suggest: any
  inspectionService: boolean
  thumbnail: string
  assignmentView: AssignmentView
  reasonView: ReasonView
  solutionView: SolutionView
  notReceived: any
  rating: any
  ratingComment: any
  attachments: any[]
  archived: boolean
  archiveAt: any
  deadline: string
  estimatedRefundValue: number
  publicStateNewView: PublicStateNewView
  stateView: any
  totalRefund: any
  ticketType: string
  komodoComplaintCreateUrl: any
  orderDetailUrl: any
  createdAt: string
  processingAt: string
  acceptedAt: string
  refundedAt: any
  rejectedAt: any
  owner: string
}

type AssignmentView = {
  id: string
  tenant: string
  project: string
  claimId: string
  assignee: string
  createdAt: string
}

type ReasonView = {
  tenant: string
  project: string
  code: string
  name: string
}

export type TicketStatusView = {
  id?: string
  tenant?: string
  code?: string
  name?: string
  description?: string
  color?: string
  sort?: number
  lastState?: boolean
}

export type TicketStateView = {
  id: string
  claimId: string
  previousState: string | any
  state: string
  timestamp: string
}

export type TicketCommentCriteria = {
  page: number
  size: number
  sort?: string
}

export type TicketCommentCreateCommand = {}
