import { io, Socket } from "socket.io-client"
import { appConfig } from "@/config/app"

let socketClient: Socket | undefined

if (typeof window !== "undefined") {
    socketClient = io(appConfig.apiSaboMiniUrl, {
    withCredentials: true,
    extraHeaders: {
      tenant: "sabomini",
    },
  })
  socketClient.on("connect", () => {
    console.log("Connected to socket server")
  })
}
export default socketClient