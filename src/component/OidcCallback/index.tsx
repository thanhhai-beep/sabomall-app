'use client'


import { useAuthentication } from '@/hook/auth/useAuthentication'
import Link from 'next/link'
import { LOADING_LOGIN } from 'public'

type Props = {}
export const OidcCallback: React.FC<Props> = () => {
  const { isNotPermission, msg } = useAuthentication()
  return (
    <div className={'h-screen flex flex-col justify-center bg-[#fdfdfd]'}>
      {!isNotPermission ? (
        <div className={'text-center margin-auto'}>
          <div className="flex flex-row justify-center mb-8">
            <img className="w-[200px] h-[200px]" src="/img/loading.png" alt={''} />
          </div>
          <p className="z-10 relative text-gray_600">{msg}</p>
          <div className="flex justify-center -mt-10 z-0">
            <img className="w-44" src={LOADING_LOGIN} alt="" />
          </div>
        </div>
      ) : (
        <div className={'text-center margin-auto '}>
          <div className="flex flex-row justify-center mb-8">
            <img src="/img/error.png" className="object-contain w-[300px] h-[300px]" alt={''} />
          </div>
          <span className="txt-center mt-6">
            <span className="splash-text txt-color-black2 mgt20">Không thể xác thực</span>
            <span className={'ml-2'}>
              <Link href="/" className="splash-text txt-color-blue2 mg-r-20">
                <span className="text-primary underline underline-offset-3">Thử lại</span>
              </Link>
            </span>
          </span>
        </div>
      )}
    </div>
  )
}
