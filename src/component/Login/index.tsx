"use client"

import Image from "next/image"
import Link from "next/link"
import { appConfig } from "@/config/app"
import cookie from "js-cookie"
import { useAuthStore } from "@/stores/authStore"
import { windowCenter } from "@/util/help"

export const LoginContainer = () => {
    const setSkipLogin = useAuthStore(state => state.setSkipLogin)

    const handleLogin = () => {
        const sbmVerify = cookie.get('sbmVerify');
        windowCenter({
            url: `${appConfig.appUrl}/open-id?code=${sbmVerify}`,
            title: 'Đăng nhập',
            w: 520,
            h: 570
        })
    }

    return (
        <div className={"bg-[url(/img/login/bg-signup.png)] bg-white bg-no-repeat bg-top bg-contain md:bg-cover min-h-[100vh]"}>
            <div className={"px-[16px] md:px-5 min-[320px]:pt-[20px] h-full md:flex pb-5"}>
                <div className="w-[90%] -mr-5 bg-[rgba(255, 255, 255, 0.8)] rounded-s-xl rounded- p-4 hidden md:block xl:max-w-[80vw]" style={{ backgroundColor: "rgb(245 245 245 / 30%)" }}>
                    <div className="flex pt-4 flex-col">
                        <img src={"/img/login/logo.svg"} alt={"logo"} className="mx-auto 2xl:w-[300px]" />
                        <p className="text-center text-[#434343] font-semibold text-sm 2xl:text-2xl">Tìm Nguồn Hàng Sỉ - Lên SaboMall</p>
                        <p className="text-[18px] font-bold text-black mt-2 text-center mb-0 2xl:text-2xl">Đối tác độc quyền của 1688 tại Việt Nam</p>
                        <p className="text-[14px] text-black text-center mt-1 2xl:text-2xl">Với hàng trăm triệu sản phẩm đang được bán</p>
                        <img src={"/img/login/sabo-id-feature.svg"} alt={"logo"} className="mx-auto h-52 mt-2 2xl:h-[30vh]" />
                    </div>
                    <div className="pt-3">
                        <div className="rounded-md px-1 py-1.5 max-w-[430px] min-w-[200px] mx-auto 2xl:max-w-[45vw] 2xl:min-w-[45vw]" style={{ backgroundColor: "rgb(245 245 245 / 71%)" }}>
                            <p className="text-center mt-0 font-semibold mb-0 2xl:text-2xl">Đối tác của <span className="text-[#ffab3a]">SaboMall</span></p>
                            <div className="flex justify-center mb-0"><p className="bg-[#ffab3a] w-10 h-[2px] rounded-lg mt-1"></p></div>
                            <div className="flex flex-row">
                                <div className="basis-1/3">
                                    <div className="rounded-md border border-gray-200 px-2 py-1 mx-0.5 h-full">
                                        <p className="m-0 text-[10px] font-semibold text-center mb-0 2xl:text-lg">Đối tác công nghệ và nguồn hàng</p>
                                        <div className="text-center">
                                            <img src={"/img/login/1688.png"} alt="" className="h-3 mx-auto 2xl:h-[34px]" />
                                        </div>
                                    </div>
                                </div>
                                <div className="basis-1/3">
                                    <div className="rounded-md border border-gray-200 px-2 py-1.5 mx-0.5 h-full flex flex-col justify-between">
                                        <p className="m-0 text-[10px] text-center font-semibold mb-1.5 2xl:text-lg">Đối tác thanh toán</p>
                                        <img src={"/img/login/worldfirst.png"} alt="" className="h-3 mx-auto 2xl:h-[34px]" />
                                    </div>
                                </div>
                                <div className="basis-1/3">
                                    <div className="rounded-md border border-gray-200 px-2 py-1.5 mx-0.5 h-full flex flex-col justify-between">
                                        <p className="m-0 text-[10px] text-center font-semibold mb-1.5 2xl:text-lg">Đối tác Affiliate</p>
                                        <img src={"/img/login/accesstrade.png"} alt="" className="h-[17px] mx-auto 2xl:h-[34px]" />
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-row pt-1">
                                <div className="basis-1/3">
                                    <div className="rounded-md border border-gray-200 px-2 py-1.5 mx-0.5 h-full flex flex-col">
                                        <p className="m-0 text-[10px] font-semibold text-center mb-1.5 2xl:text-lg">Đối tác kho vận</p>
                                        <img src={"/img/login/logo-fbu.svg"} alt="" className="h-4 mx-auto 2xl:h-8" />
                                    </div>
                                </div>
                                <div className="basis-2/3">
                                    <div className="rounded-md border border-gray-200 px-2 py-1.5 mx-0.5 h-full flex flex-col">
                                        <p className="m-0 text-[10px] text-center font-semibold mb-1.5 2xl:text-lg">Đối tác thanh toán</p>
                                        <div className="grid grid-cols-3">
                                            <img src={"/img/login/sobanhang.svg"} alt="" className="h-4 mx-auto 2xl:h-8" />
                                            <img src={"/img/login/bigseller.png"} alt="" className="h-4 mx-auto 2xl:h-8" />
                                            <img src={"/img/login/logo-goid.png"} alt="" className="h-4 mx-auto px-2 pb-[1px] 2xl:h-8" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-md border border-gray-200 px-2 py-1.5 mx-0.5 h-full mt-1">
                                <p className="m-0 text-[10px] font-semibold text-center mb-1 2xl:text-lg">Đối tác vận chuyển</p>
                                <div className="flex items-center gap-[13px] justify-center">
                                    <img src="/img/login/mega.png" alt="Ubox" className={"h-[20px] 2xl:h-[30px]"} />
                                    <img src="/img/login/eureka.png" alt="SaboMall" className={"h-[18px] 2xl:h-[27px]"} />
                                    <img src="/img/login/ctsgroup.png" alt="GobizId" className={"h-[20px] 2xl:h-[30px]"} />
                                    <img src="/img/login/tth.png" alt="SaboMall" className={"h-[20px] 2xl:h-[30px]"} />
                                    <img src="/img/login/kho-logo.png" alt="SaboMall" className={"h-[20px] 2xl:h-[30px]"} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl p-4 md:px-8 bg-white max-w-[420px] mx-auto md:mx-0 md:min-w-[450px] relative 2xl:min-w-[35vw] min-h-[95vh]">
                    <Link href="/" className="absolute right-4 top-4 text-gray-500 2xl:text-2xl" onClick={() => setSkipLogin(true)}>Bỏ qua</Link>
                    <div className={"text-center h-6 flex justify-between mb-[24px]"}>
                        {/* <FontAwesomeIcon icon={faAngleLeft} className={"w-6 h-6 text-[#1A1A1A] text-[19px]"} onClick={() => router.back()} /> */}
                        {/* <FontAwesomeIcon icon={faCircleQuestion} className={"w-6 h-6 text-[#C0C0C0] text-[19px]"} onClick={() => setIsOpenModalMoreInfo(true)} /> */}
                    </div>
                    <div className={"h-[80%]"}>
                        
                        <div>
                            <h1 className={"text-[18px] text-gray_900 font-bold mb-[44px] text-center 2xl:text-2xl"}>
                                Chào mừng bạn đến với <span className={"text-primary"}>SaboMall</span>
                            </h1>

                            <Link
                                className="!no-underline flex !h-[38px] 2xl:h-[60px] gap-[16px] items-center px-[16px] text-[#339dff] transition text-sm border-[1px] border-solid border-[#339dff] rounded-lg hover:border-[#339dff] hover:bg-[#eef7ff] font-[457] relative"
                                href="#"
                                onClick={handleLogin}
                            >
                                <Image width={44} height={20} src={"/img/login/logo-sabomall.png"} alt="logo gobiz" className="absolute left-3" />
                                <span className={"w-full text-center 2xl:text-xl block my-4"}>Đăng nhập bằng Sabo ID</span>
                            </Link>

                            <div className={"text-gray_600 text-[14px] font-normal mt-[16px]"}>
                                <div className="relative flex items-center justify-center w-full h-16 my-4">
                                    <span className="text-center z-10 px-4 bg-white 2xl:text-xl">Bạn chưa có tài khoản?</span>
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="border-t border-gray-400 w-full" />
                                    </div>
                                </div>
                                <Link href={"/register"} className={"text-primary !no-underline flex !h-[38px] 2xl:h-[60px] gap-[16px] items-center px-[16px] transition text-sm border-[1px] border-solid border-primary rounded-lg hover:border-primary hover:bg-[#ffe9e2] font-[457] relative"}>
                                    <span className={"w-full text-center 2xl:text-xl block my-4"}>Đăng ký ngay</span>
                                </Link>
                            </div>
                        </div>

                        <div className={"absolute bottom-[20%] flex flex-col items-center w-full -ml-10"}>
                            <div className={"text-[12px] text-gray_900 mb-[16px] 2xl:text-2xl"}>Tài khoản có thể sử dụng các dịch vụ của</div>
                            <div className="flex items-center gap-[24px]">
                                <img src="/img/login/ubox.svg" alt="Ubox" className={"h-[24px] 2xl:h-[48px]"} />
                                <img src="/img/login/logo-sabomall.png" alt="SaboMall" className={"h-[24px] 2xl:h-[48px]"} />
                                <img src="/img/login/logo-goid.png" alt="GobizId" className={"h-[24px] 2xl:h-[48px]"} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
