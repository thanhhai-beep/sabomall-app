import { localStore } from "./LocalStore"
import CryptoJS from "crypto-js"
import { appConfig } from "@/config/app"

export const generateCodeVerifier = (length: number) => {
  let result = ""
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  const charactersLength = characters.length
  let counter = 0
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength))
    counter += 1
  }
  return result
}

const generateCodeChallenge = (codeVerifier: string) => {
  return base64URL(CryptoJS.SHA256(codeVerifier))
}

const base64URL = (string: string | CryptoJS.lib.WordArray) => {
  return string.toString(CryptoJS.enc.Base64).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
}

const REDIRECT_URI = `${appConfig.appUrl}/authentication`
const CLIENT_ID = appConfig.openIdClientId

export const onSignIn = () => {
  const state = generateCodeVerifier(10)
  const codeVerifier = generateCodeVerifier(43)
  const codeChallenge = generateCodeChallenge(codeVerifier)
  const redirectUri = encodeURIComponent(REDIRECT_URI)
  const scopes = encodeURIComponent(appConfig.openIdScopes as string)
  sessionStorage.setItem("open_id_code_verifier", codeVerifier)
  sessionStorage.setItem("open_id_state", state)
  const authorizationUrl = `${appConfig.openIdIssuer}/oauth2/auth?response_type=code&scope=${scopes}&client_id=${CLIENT_ID}&redirect_uri=${redirectUri}&code_challenge=${codeChallenge}&code_challenge_method=S256&state=${state}`
  window.location.href = authorizationUrl
}

export const onSignUp = () => {
  window.location.href = "/signup"
}

export const onLogout = (token?: string) => {
  const loginSession = localStore?.getJson("loginSession")
  let idTokenHint = loginSession?.accessToken
  if (!idTokenHint) {
    idTokenHint = token
  }
  const postLogoutRedirectUri = encodeURIComponent(`${appConfig.appUrl}/logout`)
  const url = `${appConfig.openIdIssuer}/oauth2/sessions/logout?id_token_hint=${idTokenHint}&post_logout_redirect_uri=${postLogoutRedirectUri}&client_id=${CLIENT_ID}`
  window.location.href = url
}

export const onGetToken = async () => {
  const code = new URLSearchParams(window.location.search).get("code")
  const tokenUrl = `${appConfig.openIdIssuer}/oauth2/token`
  const redirectUri = REDIRECT_URI
  const codeVerifier = sessionStorage.getItem("open_id_code_verifier")
  const state = sessionStorage.getItem("open_id_state")
  const tokenRequestBody = new URLSearchParams({
    grant_type: "authorization_code",
    client_id: CLIENT_ID as string,
    redirect_uri: redirectUri,
    code_verifier: codeVerifier as string,
    code: code as string,
  })
  if (state !== new URLSearchParams(window.location.search).get("state")) {
    throw new Error("Invalid state")
  }
  const rs = await fetch(tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: tokenRequestBody.toString(),
  })
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => console.error(error))
  return rs
}
