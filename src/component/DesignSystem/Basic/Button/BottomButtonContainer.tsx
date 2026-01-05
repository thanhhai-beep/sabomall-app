import { FC, ReactNode } from "react"

export const BottomButtonContainer: FC<{ children: ReactNode }> = ({ children }) => {
  return <div className="fixed bottom-0 bg-white shadow-2xl p-4 w-full">{children}</div>
}
