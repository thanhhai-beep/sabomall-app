export interface INotifications {
  content: IContent[]
  pageable: IPageable
  last: boolean
  totalPages: number
  totalElements: number
  first: boolean
  size: number
  number: number
  sort: ISort
  numberOfElements: number
  empty: boolean
}

export interface IContent {
  id: string
  tenant: string
  provider: any
  user: string
  code: string
  image: string
  event: string
  content: string
  createdAt: string
  createdBy: any
  modifiedAt: any
  modifiedBy: any
  read: boolean
  link: string
  title: string
  timestamp: string
}

export interface IPageable {
  pageNumber: number
  pageSize: number
  sort: ISort
  offset: number
  paged: boolean
  unpaged: boolean
}

export interface ISort {
  empty: boolean
  sorted: boolean
  unsorted: boolean
}

export interface InfoNotifications {
  topicParent: string
  configs: IConfig[]
}

export interface IConfig {
  topicCode: string
  topicName: string
  channelCode: string
  channelName: string
  enable: boolean
}
export interface Info {
  id: string
  enable: boolean
}
