export type TPiscaleConnectInfo = {
  id: string
  appId: string
  csBotId: string
  aiBotId: string
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
}

export type TScreenContext = {
  path: string | null
  screenContext: string
  flagSearchParams?: { [key: string]: any }
  suggestionText?: any
}
