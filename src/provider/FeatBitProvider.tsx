"use client"

import { IOption } from "featbit-js-client-sdk"
import { get } from "lodash"
import { PropsWithChildren, useEffect } from "react"
import { appConfig } from "@config/app"
import { FbProvider } from "@featbit/openfeature-provider-js-client"
import { useUser } from "@hook/auth/useUser"
import { InMemoryProvider, OpenFeature } from "@openfeature/react-sdk"

const enableFeatBit = false

if (enableFeatBit) {
  const option: IOption = {
    secret: appConfig.featBitToken as string,
    api: appConfig.featBitApiUri,
    user: {
      name: "anonymous-user",
      keyId: "anonymous-user",
    },
  }

  const provider = new FbProvider(option)

  OpenFeature.setProvider(provider)
} else {
  const provider = new InMemoryProvider({
    "access-trade-enabled": {
      disabled: false,
      variants: {
        on: true,
        off: false,
      },
      defaultVariant: "on",
    },
  })

  OpenFeature.setProvider(provider)
}

export const FeatBitProvider = (props: PropsWithChildren) => {
  const { isLogged, profile } = useUser()

  useEffect(() => {
    if (isLogged && profile) {
      OpenFeature.setContext({ name: get(profile, "username"), keyId: get(profile, "username") })
    }
  }, [isLogged, profile])

  return props.children
}
