/* eslint-disable react/jsx-pascal-case */
// outsource
import {
    Alert,
    Button,
    Flex,
    Form,
    Input,
    Statistic,
    Typography
} from "antd";
import dayjs from "dayjs";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { GoArrowLeft } from "react-icons/go";
// components
// hooks
import { useAuth } from "@hooks";
// function
import { formatEmail } from "@utils";
// constants
import { EXPIREAT_KEY, FORM } from "@contants";
// styled

const { Title, Link, Text } = Typography;
const { OTP } = Input;
const { Countdown } = Statistic;

const LoginForm = () => {
    // -------------------------- VAR ---------------------------
    const [form] = Form.useForm();
    const { mutationLogin, mutationOtp, mutationResendOtp } = useAuth();
    // -------------------------- STATE -------------------------
    const [authData, setAuthData] = useState({
        username: "",
        password: "",
        requestId: "",
    });
    const formRef = useRef<any>(null);
    const [trigger, setTrigger] = useState(0);
    const [isOtp, setIsOtp] = useState<boolean>(false);
    const [tempOtp, setTempOtp] = useState<string[] | null>(null);
    const iat = localStorage.getItem(EXPIREAT_KEY);
    const isBlockByEmail = useMemo(() => {
        return Number(iat) !== 0 && dayjs().valueOf() < dayjs(iat).valueOf();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [iat, trigger]);

    const isNotMatchFormOtp = useMemo(() => {
        if (isOtp && (!tempOtp || tempOtp?.length < 6)) return true;
        return false;
    }, [isOtp, tempOtp]);
    // -------------------------- FUNCTION ----------------------
    const handleClick = () => {
        form.validateFields()
            .then((res) => {
                form.validateFields().then(() => {
                    if (!isOtp) {
                        mutationLogin.mutate({
                            email: authData?.username,
                            password: authData?.password,
                        });
                    } else {
                        const dataOtp = {
                            email: authData.username,
                            otp: res.otp,
                            requestId: mutationLogin?.data?.data?.requestId,
                        };
                        mutationOtp.mutate(dataOtp);
                    }
                });
            })
            .catch((error) => {
                // eslint-disable-next-line no-console
                console.log("Login error", error);
            });
    };
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAuthData({ ...authData, [name]: value });
    };
    const handleReSendOtp = () => {
        mutationResendOtp.mutate({
            email: authData?.username,
        });
    };

    const handleChangeOTP = (value: string[]) => {
        setTempOtp(value);
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if (!mutationLogin.isPending && mutationLogin.isSuccess) {
            setIsOtp(true);
            setTrigger(Date.now())
            const requestId = mutationLogin?.data?.requestId;
            setAuthData({
                ...authData,
                requestId,
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        mutationLogin.isSuccess,
        mutationLogin.isPending,
        mutationLogin?.data?.requestId,
    ]);
    useEffect(() => {
        form.setFieldsValue({
            username: authData?.username,
            password: authData?.password,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOtp]);

    // -------------------------- RENDER ------------------------
    const renderOtp = () => (
        <Fragment>
            {!isBlockByEmail ? (
                <Link onClick={handleReSendOtp} strong underline disabled={mutationResendOtp.isPending}>
                    Gửi lại mã xác nhận
                </Link>
            ) : (
                <Flex align='center' gap={6}>
                    <Text type='secondary' strong italic className='fs-12'>
                        Gửi lại mã sau:
                    </Text>
                    <Countdown
                        value={iat?.toString()}
                        format='ss'
                        className='custom-countdown-size'
                        onFinish={() => setTrigger(Date.now())}
                    />
                </Flex>
            )}
        </Fragment>
    );
    // -------------------------- MAIN --------------------------
    return (
        <Flex vertical className='w-full'>
            <Title level={1}>Đăng nhập</Title>
            <Form
                id={FORM.LOGIN}
                layout='vertical'
                requiredMark={false}
                form={form}
                className='mt-32'
                ref={formRef}
            >
                {isOtp ? (
                    <Flex vertical style={{ height: "212px" }}>
                        <Flex justify='space-between' align='center' className='mb-16'>
                            <Button
                                size='small'
                                icon={<GoArrowLeft size={18} />}
                                onClick={() => {
                                    setIsOtp(false);
                                    form.resetFields(["otp"])
                                }}
                            >
                                Quay lại
                            </Button>
                            {renderOtp()}
                        </Flex>
                        <Form.Item>
                            <Alert
                                title={
                                    <Text className='fs-12'>{`Chúng tôi đã gửi mã OTP đến email ${formatEmail(authData?.username)}. Vui lòng kiểm tra hộp thư của bạn để nhận mã xác thực.`}</Text>
                                }
                                type='info'
                                showIcon
                            />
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
                            labelCol={{ span: 24 }}
                            wrapperCol={{ span: 24 }}
                        >
                            <OTP className="custom-otp-size" length={6} onInput={handleChangeOTP} />
                        </Form.Item>
                    </Flex>
                ) : (
                    <Flex vertical style={{ height: "212px" }}>
                        <Form.Item
                            name='username'
                            label='Tên đăng nhập'
                            rules={[
                                {
                                    required: true,
                                    message: "Tên đăng nhập không được rỗng",
                                },
                            ]}
                        >
                            <Input
                                size='large'
                                placeholder='Nhập tên đăng nhập'
                                tabIndex={1}
                                onChange={handleInputChange}
                                name='username'
                            />
                        </Form.Item>
                        <Form.Item
                            name='password'
                            label='Mật khẩu'
                            rules={[
                                {
                                    required: true,
                                    message: "Mật khẩu không được rỗng",
                                },
                            ]}
                        >
                            <Input.Password
                                size='large'
                                placeholder='Nhập mật khẩu'
                                tabIndex={2}
                                onChange={handleInputChange}
                                name='password'
                            />
                        </Form.Item>
                    </Flex>
                )}
                <Flex justify='center' className='mt-32'>
                    <Button
                        type='primary'
                        className='w-full'
                        size='large'
                        onClick={handleClick}
                        disabled={mutationOtp.isPending || isNotMatchFormOtp}
                        loading={mutationOtp.isPending}
                        tabIndex={3}
                    >
                        {!isOtp ? "Xác nhận" : "Đăng nhập"}
                    </Button>
                </Flex>
            </Form>
        </Flex>
    );
};

export default LoginForm;
