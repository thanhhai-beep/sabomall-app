import cookie from "js-cookie"
import { jwtDecode } from "jwt-decode"
import { get } from "lodash"
import querystring from "query-string"
import { useEffect, useState } from "react"
import { appConfig } from "@/config/app"
import { clearStorage, localStore } from "@/util/LocalStore"
import { onGetToken } from "@/util/OpenId"
import socket from "@/util/SocketIO"

export const useAuthentication=() => {
  const [ isNotPermission, setIsNotPermission ]=useState( false )
  const [ msg, setMsg ]=useState( "Đang kiểm tra xác thực, vui lòng đợi" )

  useEffect( () => {
    clearStorage()
    let locationHash=window.location.hash.replace( /#/g, "?" )||""
    if ( !locationHash ) {
      locationHash=window.location.search
    }
    const params: any=querystring.parse( locationHash )
    document.title="Xác thực"
    if ( params[ "code" ] ) {
      setMsg( "Đang tiến hành đăng nhập vui lòng chờ trong giây lát" )
    } else {
      setIsNotPermission( true )
      setMsg( "Không thể đăng nhập" )
    }

    const fetchData=async () => {
      let accessToken=null
      let loggedUser=null
      try {
        const rs=await onGetToken()
        accessToken=rs?.id_token
        localStore.setJson( "loginSession", {
          accessToken,
        } )
        localStore.setItem( "accessToken", accessToken )
        cookie.set( "accessToken", accessToken, { sameSite: "None", secure: true, partitioned: true, expires: 30 } )
        //1.Call API Get userInfo
        // const response = await axios({
        //   url: appConfig.apiDota + "/profile",
        //   method: "GET",
        //   headers: {
        //     Authorization: "Bearer " + accessToken,
        //     "X-Tenant": appConfig.tenant ?? "",
        //   },
        // })

        // if (!response.data?.mobile) {
        //   localStore.setJson("isUpdatePhone", true)
        // }
        // loggedUser = response.data
        // localStore.setJson("loggedUser", response.data)
        // cookie.set("loggedUser", JSON.stringify(response.data), { sameSite: "None", secure: true, partitioned: true, expires: 30 })

        //2.Replace get from JWT
        if ( accessToken ) {
          const decoded=jwtDecode( accessToken )
          const _loggedUser={
            avatar: null,
            code: "",
            createdAt: null,
            dob: null,
            email: null,
            gender: "N/A",
            id: null,
            introductions: [],
            mobile: null,
            name: decoded?.sub,
            saleAssigned: null,
            tenant: appConfig.tenant,
            username: decoded?.sub,
            exp: decoded?.exp,
          }
          loggedUser=_loggedUser
          localStore.setJson( "loggedUser", _loggedUser )
          cookie.set( "loggedUser", JSON.stringify( _loggedUser ), { sameSite: "None", secure: true, partitioned: true, expires: 30 } )
        }
      } catch ( err ) {
        clearStorage()
        setIsNotPermission( true )
        setMsg( get( err, "response.data.message", "" ) )
      }
      const sbmVerify=cookie.get( "sbmVerify" )
      const sbmToken=cookie.get( "sbmToken" )
      // if (!socket?.connected) {
      //   socket?.connect()
      // }
      const loginData={
        isSuccess: true,
        accessToken,
        m1Session: null,
        loggedUser,
        sbmVerify,
        sbmToken,
        type: "login"
      }
      const encoder=new TextEncoder()
      const buffer=encoder.encode( JSON.stringify( loginData ) )
      socket?.emit( "sendMsg", buffer, ( data: any ) => {
        console.log( data )
      } )
      setTimeout( () => {
        window.close()
      }, 1000 )
    }
    fetchData()
  }, [] )

  return {
    isNotPermission,
    msg,
  }
}