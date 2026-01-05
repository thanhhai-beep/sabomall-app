"use client"

import { Button, Checkbox, Form, Input, message, Select } from "antd";
import { Option } from "antd/es/mentions";
import Link from "next/link";
import { css } from "@emotion/css"
import classNames from "classnames";
import { useGetStoreInfo } from "@/hook/useSapoStore";
import { useEffect, useState } from "react";
import { useRegister } from "@/hook/useAcount";
import { useRouter } from "next/navigation"

export const RegisterContainer = () => {
    const [formRef] = Form.useForm();
    const [isAgree, setIsAgree] = useState<boolean>(false)
    const createAccount = useRegister()
    const { data: storeInfo } = useGetStoreInfo()
    const [agreePolicy, setAgreePolicy] = useState(false);
    const [agree1688ShopPolicy, setAgree1688ShopPolicy] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    useEffect(() => {
        if (storeInfo) {
            const username = storeInfo?.email?.split('@')[0];
            formRef.setFieldValue("username", username)
            formRef.setFieldValue("email", storeInfo?.email)
            formRef.setFieldValue("phone", storeInfo?.phone)
            formRef.setFieldValue("fullname", storeInfo?.storeOwner)
        }
        // eslint-disable-next-line
    }, [storeInfo])

    const prefixSelector = (
        <Form.Item name="prefix" noStyle>
          <Select style={{ width: 90 }} defaultValue="+84">
            <Option value="+84">+84</Option>
          </Select>
        </Form.Item>
    );

    const handleKeyPress = (event: any) => {
        const charCode = event.charCode;
        if (charCode < 48 || charCode > 57) {
            event.preventDefault();
        }
    };

    const preventWhitespace = (event: any) => {
        if (event.key === ' ') {
          event.preventDefault();
        }
    };
    
    const preventPasteWhitespace = (event: any) => {
        event.preventDefault();
        const paste = (event.clipboardData).getData('text');
        const cleanedPaste = paste.replace(/\s/g, '');
        const currentUsername = formRef.getFieldValue('username') || '';
        formRef.setFieldsValue({ username: currentUsername + cleanedPaste });
    };

    const onFinish = (values: any) => {
        setIsLoading(true)
        if (!agreePolicy || !agree1688ShopPolicy) {
            setIsAgree(true)
            setTimeout(() => {
                setIsLoading(false)
            }, 1000);
            return
        } else {
            setIsAgree(false)
        }
        
        const stateForm = {
            username: values?.username,
            email: values?.email,
            phone: values?.phone,
            name: values?.fullname,
            password: values?.password,
            agreePolicy: agreePolicy,
            agree1688ShopPolicy: agree1688ShopPolicy,
            ref: 'EF06455'
        }
        
        createAccount.mutateAsync(stateForm)
        .then(() => {
            message.success("Đăng ký thành công");
            formRef.resetFields();
            setTimeout(() => {
                setIsLoading(false)
                router.push('/')
            }, 1000);
        })
        .catch((err:any) => {
            setTimeout(() => {
                setIsLoading(false)
            }, 1000);
            message.error(err?.response?.data?.message);
        });
        setIsAgree(false)
    }
    const customInputAdd = css(`
        input{
            height: 40px;
        }
        @media (min-width: 1536px) {
            input {
                height: 60px;
            }
            input, label, span, .ant-form-item-explain-error{
                font-size: 1.25rem !important;
            }
        }
    `)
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
                <div className="rounded-xl p-4 md:px-8 bg-white h-full max-w-[420px] mx-auto md:mx-0 md:min-w-[450px] relative 2xl:min-w-[35vw] min-h-[95vh]">
                    <Link href="/login" className="absolute right-4 top-4 text-gray-500 2xl:text-2xl">Bỏ qua</Link>
                    <div className={"text-center h-6 flex justify-between mb-[24px]"}>
                        {/* <FontAwesomeIcon icon={faAngleLeft} className={"w-6 h-6 text-[#1A1A1A] text-[19px]"} onClick={() => router.back()} /> */}
                        {/* <FontAwesomeIcon icon={faCircleQuestion} className={"w-6 h-6 text-[#C0C0C0] text-[19px]"} onClick={() => setIsOpenModalMoreInfo(true)} /> */}
                    </div>
                    <div className={"relative h-[80%]"}>
                        <div>
                            <h1 className={"text-[18px] text-gray_900 font-bold mb-[44px] text-center 2xl:text-2xl"}>
                                Chào mừng bạn đến với <span className={"text-primary"}>SaboMall</span>
                            </h1>

                            <Form 
                                form={formRef}
                                onFinish={onFinish}
                                name="validateOnly"
                                layout="vertical"
                                className={classNames(customInputAdd)}
                                autoComplete="off">
                                <Form.Item 
                                    name="username" 
                                    label="Tên đăng nhập" 
                                    rules={[
                                        { required: true, message: "Tên đăng nhập bắt buộc" },
                                        { pattern: /^[A-Za-z0-9]*$/, message: "Tên đăng nhập không chứa ký tự đặc biệt" }
                                        ]}>
                                    <Input 
                                        placeholder="Tên đăng nhập" 
                                        className="rounded-md h-10 2xl:text-xl 2xl:h-[60px]" 
                                        onKeyPress={preventWhitespace}
                                        onPaste={preventPasteWhitespace}
                                        />
                                </Form.Item>
                                <Form.Item 
                                    name="email" 
                                    label="Email" 
                                    rules={[
                                        { required: true, message: "Email bắt buộc" }, 
                                        { type: 'email', message: "Email không hợp lệ" }
                                    ]} >
                                    <Input placeholder="Email" className="rounded-md h-10 2xl:text-xl 2xl:h-[60px]"/>
                                </Form.Item>
                                <Form.Item 
                                    name="phone" 
                                    label="Số điện thoại" 
                                    rules={[{ required: true, message: "Số điện thoại bắt buộc" }, { pattern: /^\d{9,10}$/, message: "Số điện thoại có từ 9-10 ký tự" }]} >
                                    <Input 
                                        addonBefore={prefixSelector} 
                                        placeholder="Số điện thoại" 
                                        style={{ width: '100%' }} 
                                        onKeyPress={handleKeyPress}
                                        maxLength={10}
                                        className="rounded-md h-10 2xl:text-xl 2xl:h-[60px]"/>
                                </Form.Item>
                                <Form.Item 
                                    name="fullname" 
                                    label="Họ và tên" 
                                    rules={[
                                        { required: true, message: "Họ và tên bắt buộc" },
                                        { validator: (_, value) => {
                                            if (value && value.trim() === '') {
                                              return Promise.reject(new Error('Họ và tên bắt buộc'));
                                            }
                                            return Promise.resolve();
                                          }
                                        }
                                        ]}>
                                    <Input placeholder="Họ và tên" className="rounded-md h-10 2xl:text-xl 2xl:h-[60px]"/>
                                </Form.Item>
                                <Form.Item 
                                    name="password" 
                                    label="Mật khẩu" 
                                    rules={[{ required: true, message: "Mật khẩu bắt buộc" },
                                    {
                                        validator: (_, value) => {
                                            if (value && (value.length < 6 || value.length > 32)) {
                                                return Promise.reject(new Error('Mật khẩu từ 6-32 ký tự'));
                                            }
                                            return Promise.resolve();
                                        }
                                    }]}>
                                    <Input.Password placeholder="Mật khẩu" onKeyPress={preventWhitespace} className="rounded-md h-10 2xl:text-xl 2xl:h-[60px]"/>
                                </Form.Item>
                                <Form.Item name="agreePolicy" className="mb-2">
                                    <Checkbox onChange={(e) => {setAgreePolicy(e.target.checked)}}>Đồng ý với <Link href="https://help.sabomall.com/dieu-khoan-giao-dich-qua-sabomall" target="_blank">Điều khoản dịch vụ</Link> của SaboMall</Checkbox>
                                </Form.Item>
                                <Form.Item name="agree1688ShopPolicy" className="mb-2">
                                    <Checkbox onChange={(e) => {setAgree1688ShopPolicy(e.target.checked)}}>Tôi đồng ý với
                                        <Link href="https://terms.alicdn.com/legal-agreement/terms/common_platform_service/20230920180838377/20230920180838377.html?spm=fxg_4437992.offer-search.0.0.7b433655A35V9o" target="_blank"> Điều khoản dịch vụ, </Link>
                                        <Link href="https://terms.alicdn.com/legal-agreement/terms/privacy_policy_full/20230919144510933/20230919144510933.html?spm=fxg_4437992.offer-search.0.0.7b433655A35V9o" target="_blank">Chính sách bảo mật</Link> và 
                                        <Link href="https://terms.alicdn.com/legal-agreement/terms/b_end_product_protocol/20231031170142902/20231031170142902.html?spm=fxg_4437992.offer-search.0.0.7b433655A35V9o" target="_blank"> Thoả thuận liên kết tài khoản giữa SaboMall và 1688</Link>
                                    </Checkbox>
                                </Form.Item>
                                {isAgree && <p className="text-primary 2xl:text-xl">Vui lòng xác nhận đồng ý với điều khoản dịch vụ để tiếp tục</p>}
                                <Form.Item>
                                    <Button htmlType="submit" type="primary" loading={isLoading} className="w-full h-10 rounded-md 2xl:h-[60px] mt-3">Đăng ký</Button>
                                </Form.Item>
                            </Form>
                        </div>
                        {/* <div className={"absolute bottom-0 flex flex-col items-center w-full"}>
                            <div className={"text-[12px] text-gray_900 mb-[16px] 2xl:text-2xl"}>Tài khoản có thể sử dụng các dịch vụ của</div>
                            <div className="flex items-center gap-[24px]">
                                <img src="/img/login/ubox.svg" alt="Ubox" className={"h-[24px] 2xl:h-[48px]"} />
                                <img src="/img/login/logo-sabomall.png" alt="SaboMall" className={"h-[24px] 2xl:h-[48px]"} />
                                <img src="/img/login/logo-goid.png" alt="GobizId" className={"h-[24px] 2xl:h-[48px]"} />
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    )
}
