class LocalStore {
  getItem = (key: string) => {
    if (typeof window === "undefined") return
    return localStorage.getItem(key)
  }

  setItem = (key: string, value: any) => {
    if (typeof window === "undefined") return

    return localStorage.setItem(key, value)
  }

  removeItem = (key: string) => {
    if (typeof window === "undefined") return

    return localStorage.removeItem(key)
  }

  getJson = (key: string) => {
    if (typeof window === "undefined") return

    const value = this.getItem(key)
    try {
      return value ? JSON.parse(value) : null
    } catch {
      return null
    }
  }

  setJson = (key: string, value: any) => {
    if (typeof window === "undefined") return

    return this.setItem(key, JSON.stringify(value))
  }
}

const localStore = new LocalStore()

export const clearStorage = () => {
  localStore.removeItem('loginSession')
  // localStore.removeItem('m1_session')
  localStore.removeItem('loggedUser')
  // localStore.removeItem('expiresAt')
  // localStore.removeItem('exchangeRates')
  // localStore.removeItem('skuSelected')
  // localStore.removeItem('isUpdatePhone')
  // localStore.removeItem('isVerifyPhone')
  // localStore.removeItem('default_order_services')
  // localStore.removeItem('defaut_deposit_percentage')
}

export { localStore }
