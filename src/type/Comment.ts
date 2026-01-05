export interface CommentView {
  id?: string
  content?: string
  author?: Author
  timestamp?: string
  recall?: boolean
  recallTime?: any
  attachments?: any[]
  claimCode?: string
  tenant?: any
}

export interface Author {
  id?: any
  userId?: any
  username?: string
  email?: any
  fullname?: string
  nickname?: any
  avatar?: string
  phone?: any
  internal?: any
  authorities?: any
  locale?: any
  timezone?: any
  masterPassword?: any
  minSuggest?: any
  maxSuggest?: any
}

export interface CommentCriteria {
  page: number
  size: number
  sort?: string
}
