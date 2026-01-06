/* eslint-disable react/jsx-pascal-case */
// outsource
import {
    Alert,
    Button,
    Col,
    Flex,
    Form,
    Input,
    Modal,
    Row,
    Statistic,
    Typography,
    message,
} from "antd";
import dayjs from "dayjs";
import { Fragment, useEffect, useMemo, useState } from "react";
import { GoArrowLeft } from "react-icons/go";
import { IoCloseCircleOutline } from "react-icons/io5";
// components
// hooks
import { useAuth } from "@hooks";
// function
import { formatEmail } from "@utils";
// constants
import { EXPIREAT_KEY, FORM } from "@contants";
// styled

const { Title, Link, Text } = Typography;
const { Countdown } = Statistic;
const { OTP } = Input;

const DialogResetPassword = () => {
    // -------------------------- VAR ---------------------------
    const { queryDialogPassword, handleDialogPassword, mutationChangePassword, mutationConfirmPassword } = useAuth();
    const { data } = queryDialogPassword;
    const [form] = Form.useForm();
    const { useProfile } = useAuth();
    const { data: profile } = useProfile();
    // -------------------------- STATE -------------------------
    const [isOtp, setIsOtp] = useState<boolean>(false);
    const [authData, setAuthData] = useState({
        oldPassword: "",
        newPassword: "",
        rePassword: "",
    });
    const [trigger, setTrigger] = useState(0);
    const iat = localStorage.getItem(EXPIREAT_KEY);
    const isBlockByEmail = useMemo(() => {
        return Number(iat) !== 0 && dayjs().valueOf() < dayjs(iat).valueOf();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [iat, trigger]);
    const [ tempOtp, setTempOtp ] = useState<string[] | null>(null)
    const isNotMatchFormOtp = useMemo(() => {
        if(isOtp && ( !tempOtp || tempOtp?.length < 6)) return true
        return false
    },[isOtp, tempOtp])
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleDialogPassword(false);
        form.resetFields();
    };

    const handleSendOtp = () => {
        if (profile?.email) {
            const dataOtp = {
                oldPassword: authData?.oldPassword,
                newPassword: authData?.newPassword
            };
            mutationChangePassword.mutate(dataOtp);
        } else {
            message.error("Không tìm thấy Email của Merchant!");
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAuthData({ ...authData, [name]: value });
    };

    const handleClick = () => {
        form.validateFields()
        .then((res) => {
            if( !isOtp ) {
                handleSendOtp()
            } else {
                const requestId = mutationChangePassword.data?.requestId
                if( requestId ) {
                    mutationConfirmPassword.mutate({
                        requestId ,
                        otp: res?.otp
                    });
                }
                
            }
        })
        .catch((error) => {
            console.log("Can not change password:", error)
        })
    };

    const handleChangeOTP = (value: string[]) => {
        setTempOtp(value)
    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if( !mutationChangePassword.isPending ) {
            if( mutationChangePassword.isError ) {
                setIsOtp(false)
            }
            if( mutationChangePassword.isSuccess ) {
                setIsOtp(true)
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[mutationChangePassword.isPending, mutationChangePassword.isSuccess])

    useEffect(() => {
        form.setFieldsValue({
            oldPassword: authData?.oldPassword,
            newPassword: authData?.newPassword,
            rePassword: authData?.rePassword,
        })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[isOtp])

    useEffect(() => {
        if( !mutationConfirmPassword.isPending && mutationConfirmPassword.isSuccess) {
            handleClose()
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[mutationConfirmPassword.isPending, mutationConfirmPassword.isSuccess])
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(data)}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Thay đổi mật khẩu
                </Title>
            }
            footer={null}
            width={768}
            closeIcon={<IoCloseCircleOutline size={36} />}
            onCancel={handleClose}
        >
            <Form layout='vertical' form={form} requiredMark={false} id={FORM.CHANGE_PASSWORD}>
                {isOtp ? (
                    <Fragment>
                        <Form.Item>
                            <Button className="mt-16" size="small" icon={<GoArrowLeft size={18} />} onClick={() => setIsOtp(false)} >
                                Quay lại
                            </Button>
                        </Form.Item>
                        <Form.Item>
                            <Alert message={`Chúng tôi đã gửi mã OTP đến email ${formatEmail(profile?.email)}. Vui lòng kiểm tra hộp thư của bạn để nhận mã xác thực.`} type="info" showIcon />
                        </Form.Item>
                        <Form.Item
                            name='otp'
                            label='Mã xác nhận'
                            rules={[
                                {
                                    required: true,
                                    message: "Mã xác nhận không được rỗng",
                                },
                            ]}
                        >
                            <OTP onInput={handleChangeOTP} length={6} />
                        </Form.Item>
                        <Col span={24}>
                            <Row justify='end' align='middle'>
                                <Col>
                                    {!isBlockByEmail ? (
                                        <Link
                                            strong
                                            onClick={handleSendOtp}
                                            underline
                                        >
                                            Gửi lại mã xác nhận
                                        </Link>
                                    ) : (
                                        <Flex align='center' gap={6}>
                                            <Text
                                                type='secondary'
                                                strong
                                                italic
                                                className='fs-12'
                                            >
                                                Gửi lại mã sau:
                                            </Text>
                                            <Countdown
                                                value={iat?.toString()}
                                                format='ss'
                                                className='custom-countdown-size'
                                                onFinish={() =>
                                                    setTrigger(Date.now())
                                                }
                                            />
                                        </Flex>
                                    )}
                                </Col>
                            </Row>
                        </Col>
                    </Fragment>
                ) : (
                    <Fragment>
                        <Form.Item
                            name='oldPassword'
                            label='Nhập mật khẩu cũ'
                            rules={[
                                {
                                    required: true,
                                    message: "Mật khẩu cũ không được rỗng",
                                },
                            ]}
                        >
                            <Input.Password
                                size='large'
                                placeholder='Nhập mật khẩu cũ'
                                tabIndex={1}
                                onChange={handleInputChange}
                                name='oldPassword'
                            />
                        </Form.Item>
                        <Form.Item
                            name='newPassword'
                            label='Mật khẩu mới'
                            dependencies={["oldPassword"]}
                            rules={[
                                {
                                    required: true,
                                    message: "Mật khẩu mới không được rỗng",
                                },
                                {
                                    validator: (_, value) => {
                                        if (!value) {
                                            return Promise.resolve();
                                        }
                                        const errors: string[] = [];
                                        if (value.length < 8) {
                                            errors.push("ít nhất 8 ký tự");
                                        }
                                        if (!/[A-Z]/.test(value)) {
                                            errors.push(
                                                "ít nhất một chữ cái viết hoa"
                                            );
                                        }
                                        if (!/[a-z]/.test(value)) {
                                            errors.push(
                                                "ít nhất một chữ cái viết thường"
                                            );
                                        }
                                        if (!/[0-9]/.test(value)) {
                                            errors.push("ít nhất một số");
                                        }
                                        if (
                                            !/[!@#$%^&*(),.?":{}|<>]/.test(
                                                value
                                            )
                                        ) {
                                            errors.push(
                                                "ít nhất một ký tự đặc biệt"
                                            );
                                        }
                                        return errors.length === 0
                                            ? Promise.resolve()
                                            : Promise.reject(
                                                  new Error(
                                                      `Mật khẩu phải bao gồm ${errors.join(", ")}`
                                                  )
                                              );
                                    },
                                },
                                {
                                    validator(_, value) {
                                        const oldPassword = authData.oldPassword
                                        if (value === oldPassword)
                                            return Promise.reject(
                                                "Mật khẩu mới trùng với mật khẩu cũ"
                                            );
                                        return Promise.resolve();
                                    },
                                },
                            ]}
                        >
                            <Input.Password
                                size='large'
                                placeholder='Nhập mật khẩu mới'
                                tabIndex={2}
                                onChange={handleInputChange}
                                name='newPassword'
                            />
                        </Form.Item>
                        <Form.Item
                            name='rePassword'
                            label='Mật lại khẩu mới'
                            dependencies={["newPassword"]}
                            rules={[
                                {
                                    required: true,
                                    message: "Mật khẩu mới không được rỗng",
                                },
                                {
                                    validator(_, value) {
                                        const newPassword = authData.newPassword
                                        if (value !== newPassword)
                                            return Promise.reject(
                                                "Mật khẩu không khớp"
                                            );
                                        return Promise.resolve();
                                    },
                                },
                            ]}
                        >
                            <Input.Password
                                size='large'
                                placeholder='Nhập lại mật khẩu mới'
                                tabIndex={2}
                                onChange={handleInputChange}
                                name='rePassword'
                            />
                        </Form.Item>
                    </Fragment>
                )}
                <Row gutter={[32,0]} className="mt-32">
                    <Col span={12}>
                        <Button danger className="w-full" onClick={handleClose}>
                            Huỷ
                        </Button>
                    </Col>
                    <Col span={12}>
                        <Button 
                            type='primary' 
                            className='w-full' 
                            onClick={handleClick}
                            disabled={mutationConfirmPassword.isPending || isNotMatchFormOtp}
                            loading={mutationConfirmPassword.isPending}
                        >
                            {!isOtp ? "Xác nhận" : "Đổi mật khẩu"}
                        </Button>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};
export default DialogResetPassword;
