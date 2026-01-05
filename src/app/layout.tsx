import "./app.css"
import type { Metadata } from "next"
import Script from "next/script"
import React from "react"
import { AntdRegistry } from "@ant-design/nextjs-registry"
import { LayoutCsr } from "@app/layout-csr"
import { config } from "@fortawesome/fontawesome-svg-core"
import "@fortawesome/fontawesome-svg-core/styles.css"
import { AppProvider } from "@provider/AppProvider"
import { StyledComponentsProvider } from "@provider/StyledComponentProvider"
import { Profile } from "@type/Profile"
import { Analytics } from "@vercel/analytics/react"
import { NotificationsApi } from "@/api/Server/Notifications"
import { appConfig } from "@/config/app"
import { isLogged } from "@/middleware/checkLogin"
import { checkPolicy } from "@/middleware/checkPolicy"
import { Onboarding } from "@/component/Onboarding"
import { LayoutAuth } from "./layout-auth"

// Import the CSS
config.autoAddCss = false // Tell Font Awesome to skip adding the CSS automatically since it's being imported above

export const metadata: Metadata = {
  title: "Tìm nguồn hàng sỉ - Lên SaboMall",
  description: "Tìm nguồn hàng sỉ - Lên SaboMall",
  keywords: "",
  openGraph: {
    title: "Tìm nguồn hàng sỉ - Lên SaboMall",
    description: "Tìm nguồn hàng sỉ - Lên SaboMall",
    images: {
      url: "/img_thumbnail.png",
      width: "100%",
      height: "100%",
    },
  },
  twitter: {
    title: "Tìm nguồn hàng sỉ - Lên SaboMall",
    description: "Tìm nguồn hàng sỉ - Lên SaboMall",
    images: {
      url: "/img_thumbnail.png",
      width: "100%",
      height: "100%",
    },
  },
}

// Don't remove
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 2,
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { logged, profile, status } = await isLogged()
  let isAgreePolicy = false
  let isNotifiable = false
  const isPhoneVerified = !!profile?.mobile
  if (logged) {
    const result = await checkPolicy()
    if (result) {
      isAgreePolicy = result.alibabaPolicy
      //isPhoneVerified = result.verifyPhone
      isNotifiable = result.notifiable
    }
    if (!isNotifiable) {
      await NotificationsApi.postNotificationsUser()
    }
  }

  return (
    <html lang={"vi"}>
      <head>
        <meta name="facebook-domain-verification" content="wsscykvp4gg0d2g5b8q444c0bu2r3r" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://connect.facebook.net" />
        <link rel="preconnect" href="https://www.clarity.ms" />
        <link rel="preconnect" href="https://g.alicdn.com" />
        <link rel="preconnect" href="https://o.alicdn.com" />
        <link rel="preconnect" href="https://ap.stape.info" />
        <link rel="preconnect" href={"https://" + new URL(appConfig.apiUrl).hostname} />
        <link rel="preconnect" href={"https://" + new URL(appConfig.m1ApiUrl).hostname} />
        <link rel="preconnect" href={"https://" + new URL(appConfig.m2ApiUrl).hostname} />
        <link rel="preconnect" href={"https://" + new URL(appConfig.apiGsaBi).hostname} />
        <link rel="preconnect" href={"https://" + new URL(appConfig.apiCbPay).hostname} />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, interactive-widget=resizes-content" />
      </head>
      <body className={"p-0 m-0 bg-gray_50"}>
        <AntdRegistry>
          <StyledComponentsProvider>
            <AppProvider logged={logged}>
              {children}
              {logged && <LayoutCsr profile={profile as Profile} agreePolicy={isAgreePolicy} verifyPhone={isPhoneVerified} />}
              <Onboarding />
              <LayoutAuth status={status}/>
            </AppProvider>
          </StyledComponentsProvider>
        </AntdRegistry>
        <Script type="text/javascript" src="/libs/tracking.js" strategy={"lazyOnload"} async={true} />
        <Script src="https://o.alicdn.com/fuwu-assets/alife-open-sdk/index.js" strategy={"lazyOnload"} async={true} />
        <Script src="https://g.alicdn.com/code/npm/@alife/channel-uni-logger/1.0.0/index.js" strategy={"lazyOnload"} async={true} />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${appConfig.gaCode}`} strategy="lazyOnload" async={true} />
        <Script id="google-analytics" strategy="lazyOnload" async={true}>
          {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('set', { 'cookie_flags': 'SameSite=None;Secure' });
                gtag('config', '${appConfig.gaCode}');
              `}
        </Script>
        <Script id="google-tag" strategy="lazyOnload" async={true}>
          {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-K7SWFZ4J');
            `}
        </Script>
        <Script id="ms-clarity" strategy={"lazyOnload"} async={true}>
          {`
              (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "kn8svrsq90");
              `}
        </Script>
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K7SWFZ4J" height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe>
        </noscript>
      </body>
      <Analytics />
    </html>
  )
}
