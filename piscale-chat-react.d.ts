declare module "@communi/chat-react" {
  const PSChatProvider: any
  const PSThreadList: any
  const PSConversation: any
  const PSUIProvider: any
  export = { PSChatProvider, PSThreadList, PSConversation, PSUIProvider, useSelectThread, PSHelper, useIsInitSuccess }
  // eslint-disable-next-line import/no-anonymous-default-export
  export default { PSChatProvider, PSThreadList, PSConversation, PSUIProvider, useSelectThread, PSHelper, useIsInitSuccess }
}
