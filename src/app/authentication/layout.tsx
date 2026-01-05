import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Xác thực tài khoản - SaboMall',
    description: '',
}

type Props = {
    children?: React.ReactNode
}

export default function LayoutScreenAuthentication({ children }: Props) {
    return <div className={"authentication-layout"}>{children}</div>
}
