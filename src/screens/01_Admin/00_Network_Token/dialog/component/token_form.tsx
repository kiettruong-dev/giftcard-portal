// outsource
import { Col, Form, Input, InputNumber, Row, Select, Switch } from "antd";
import { useMemo } from "react";
// components]
import { Logo, Network } from "@components";
// hooks
// function
import { formatterInputNumber, parserInputNumber } from "@utils";
// constants
import { MAX_NUMBER_DECIMALS } from "@contants";
import { useNetworkToken } from "@hooks";
// styled

const TokenForm = ({
    isPageEdit,
    trigger,
    imgUrl,
}: {
    isPageEdit?: boolean;
    trigger?: number;
    imgUrl?: string;
}) => {
    // -------------------------- VAR ---------------------------
    const { useInfiniteNetwork } = useNetworkToken();
    const form = Form.useFormInstance();
    const decimal = form.getFieldValue("decimal");
    const precision = !decimal
        ? 0
        : Number(decimal) > MAX_NUMBER_DECIMALS
          ? MAX_NUMBER_DECIMALS
          : (Number(decimal) ?? 0);
    const {
        data: allNetwork,
        fetchNextPage: fetchNextPageForNetwork,
        hasNextPage: hasNextPageForNetwork,
        isFetchingNextPage: isFetchingNextPageForNetwork,
        isLoading: isLoadingForNetwork,
    } = useInfiniteNetwork();
    const option = [
        { label: "Đang hoạt động", value: true },
        { label: "Ngừng hoạt động", value: false },
    ];
    // -------------------------- STATE -------------------------
    const optNetwork = useMemo(() => {
        return allNetwork?.pages.flatMap((page) =>
            page?.networks.map((item) => ({
                value: item.chainId,
                label: item.chainName,
                logoUrl: item?.logoUrl,
            }))
        );
    }, [allNetwork?.pages]);
    // -------------------------- FUNCTION ----------------------
    const onChangeNetwork = (value: string) => {
        form.setFieldValue("chainId", value);
    };

    const onScrollForPosition = (event) => {
        const { target } = event;
        if (
            target.scrollTop + target.offsetHeight >=
            target.scrollHeight - 10
        ) {
            if (hasNextPageForNetwork && !isFetchingNextPageForNetwork) {
                fetchNextPageForNetwork();
            }
        }
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32, 0]}>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Network'
                    name='chainId'
                    rules={[
                        { required: true, message: "Network không được rỗng" },
                    ]}
                >
                    <Select
                        className='w-full'
                        size='large'
                        placeholder='Chọn Network'
                        options={optNetwork}
                        loading={isLoadingForNetwork}
                        listHeight={150}
                        onPopupScroll={onScrollForPosition}
                        onChange={onChangeNetwork}
                        optionRender={(option) => (
                            <Network
                                chainName={option?.data?.label}
                                logoUrl={option?.data?.logoUrl}
                                isNotShowTooltip
                            />
                        )}
                        allowClear
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Symbol'
                    name='symbol'
                    rules={[
                        {
                            required: true,
                            message: "Symbol không được rỗng",
                        },
                        {
                            type: "string",
                            max: 18,
                            message: "Symbol không quá 18 ký tự",
                        },
                    ]}
                >
                    <Input
                        placeholder='Nhập Symbol'
                        size='large'
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Decimal'
                    name='decimals'
                    rules={[
                        {
                            required: true,
                            message: "Decimal không được rỗng",
                        },
                        {
                            type: "number",
                            max: 18,
                            message: "Decimal nhỏ hơn 18",
                        },
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập Decimal'
                        controls={false}
                        size='large'
                        formatter={formatterInputNumber}
                        parser={(value) => parserInputNumber(value, precision)}
                        precision={precision}
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Testnet'
                    name='isTestnet'
                    initialValue={false}
                >
                    <Switch size='default' />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Mức tối thiểu tạo e-voucher'
                    name='minVoucherAmount'
                    rules={[
                        {
                            required: true,
                            message:
                                "Mức tối thiểu tạo e-voucher không được rỗng",
                        },
                        {
                            type: "number",
                            min: 0,
                            message:
                                "Mức tối thiểu tạo e-voucher phải lớn hơn 0",
                        },
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập số lượng tối thiểu tạo e-voucher'
                        controls={false}
                        size='large'
                        className='w-full'
                        formatter={formatterInputNumber}
                        parser={(value) => parserInputNumber(value, precision)}
                        precision={precision}
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Mức tối đa tạo e-voucher'
                    name='maxVoucherAmount'
                    rules={[
                        {
                            required: true,
                            message: "Mức tối đa tạo e-voucher không được rỗng",
                        },
                        {
                            type: "number",
                            min: 0,
                            message: "Mức tối đa tạo e-voucher phải lớn hơn 0",
                        },
                        {
                            validator: (_, value) => {
                                const minVoucherAmount =
                                    form.getFieldValue("minVoucherAmount");
                                if (
                                    typeof minVoucherAmount === "number" &&
                                    value <= minVoucherAmount
                                ) {
                                    return Promise.reject(
                                        "Mức tối đa tạo e-voucher không nhỏ hơn mức tối thiểu tạo e-voucher"
                                    );
                                }
                                return Promise.resolve();
                            },
                        },
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập số lượng tối đa tạo e-voucher'
                        controls={false}
                        size='large'
                        className='w-full'
                        formatter={formatterInputNumber}
                        parser={(value) => parserInputNumber(value, precision)}
                        precision={precision}
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Mức tối thiểu nắm giữ trong ví'
                    name='walletMinBalance'
                    rules={[
                        {
                            required: true,
                            message:
                                "Mức tối thiểu nắm giữ trong ví không được rỗng",
                        },
                        {
                            type: "number",
                            min: 0,
                            message:
                                "Mức tối thiểu nắm giữ trong ví phải lớn hơn 0",
                        },
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập mức tối thiểu nắm giữ trong ví'
                        controls={false}
                        size='large'
                        formatter={formatterInputNumber}
                        parser={(value) => parserInputNumber(value, precision)}
                        precision={precision}
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Mức tối đa nắm giữ trong ví'
                    name='walletMaxBalance'
                    dependencies={["walletMinBalance"]}
                    rules={[
                        // {
                        //     required: true,
                        //     message: "Mức tối đa nắm giữ trong ví không được rỗng",
                        // },
                        // {
                        //     type: "number",
                        //     min: 0,
                        //     message:
                        //         "Mức tối đa nắm giữ trong ví phải lớn hơn 0",
                        // },
                        {
                            validator: (_, value) => {
                                const walletMinBalance =
                                    form.getFieldValue("walletMinBalance");
                                if (
                                    typeof walletMinBalance === "number" &&
                                    value <= walletMinBalance
                                ) {
                                    return Promise.reject(
                                        "Mức tối đa nắm giữ không nhỏ hơn mức tối thiểu nắm giữ"
                                    );
                                }
                                return Promise.resolve();
                            },
                        },
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập mức tối đa nắm giữ token trong ví'
                        controls={false}
                        size='large'
                        className='w-full'
                        formatter={formatterInputNumber}
                        parser={(value) => parserInputNumber(value, precision)}
                        precision={precision}
                    />
                </Form.Item>
            </Col>

            {isPageEdit && (
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Form.Item label='Trạng thái' name='isActive'>
                        <Select
                            className='w-full'
                            options={option}
                            size='large'
                        />
                    </Form.Item>
                </Col>
            )}
            <Col span={24}>
                <Form.Item
                    label='Địa chỉ contract'
                    name='tokenAddress'
                    rules={[
                        {
                            required: true,
                            message: "Địa chỉ contract không được rỗng",
                        },
                        {
                            type: "string",
                            max: 42,
                            message: "Địa chỉ contract không quá 42 ký tự",
                        },
                    ]}
                >
                    <Input
                        placeholder='Nhập địa chỉ contract'
                        size='large'
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col span={24}>
                <Logo trigger={trigger} imgUrl={imgUrl} />
            </Col>
        </Row>
    );
};
export default TokenForm;
