export const sendFbTracking = (eventName: string, data: any) => {
  if (window && window?.fbq) {
    window?.fbq("track", eventName, data)
  }
}
