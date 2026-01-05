import cookie from "js-cookie"
import { io, Socket } from "socket.io-client"
import { appConfig } from "@/config/app"

let socket: Socket|undefined

if ( typeof window!=="undefined" ) {
  socket=io( appConfig.apiSaboMiniUrl, {
    withCredentials: true,
    extraHeaders: {
      tenant: "sabomini",
    },
    autoConnect: true,
    path: "/wss",
    reconnection: true,
    reconnectionAttempts: 100,
    reconnectionDelay: 500,
    transports: [ "websocket" ],
  } )
  socket.emit( "joinRoom", cookie.get( "sbmVerify" ) )
}
export default socket