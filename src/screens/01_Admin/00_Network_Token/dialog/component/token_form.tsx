// outsource
import { Col, Form, Input, InputNumber, Row, Select } from "antd";
// components]
import { Logo } from "@components";
// hooks
// function
import { formatterInputNumber, parserInputNumber } from "@utils";
// constants
import { MAX_NUMBER_DECIMALS } from "@contants";
// styled

const TokenForm = ({ trigger }: { trigger?: number }) => {
    // -------------------------- VAR ---------------------------
    const form = Form.useFormInstance()
    const decimal = form.getFieldValue("decimal")
    const precision = Number(decimal) > MAX_NUMBER_DECIMALS ? MAX_NUMBER_DECIMALS : Number(decimal) ?? 0
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32,0]}>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Network'
                    name='network'
                    rules={[
                        { required: true, message: "Network không được rỗng" },
                    ]}
                >
                    <Select
                        className="w-full"
                        size="large"
                        options={[]}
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
                    name='decimal'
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
                    label='Mức tối thiểu tạo e-voucher'
                    name='minAmountVoucher'
                    rules={[
                        {
                            required: true,
                            message: "Mức tối thiểu tạo e-voucher không được rỗng",
                        },
                        {
                            type:"number",
                            min: 0,
                            message: "Mức tối thiểu tạo e-voucher phải lớn hơn 0"
                        }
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
                    label='Mức tối đa nắm giữa token trong ví'
                    name='maxAmountInWallet'
                    rules={[
                        {
                            required: true,
                            message: "Mức tối đa nắm giữ token trong ví",
                        },
                        {
                            type:"number",
                            min: 0,
                            message: "Mức tối đa nắm giữ token trong ví phải lớn hơn 0"
                        }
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
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Mức tối thiểu nắm giữa token trong ví'
                    name='minAmountInWallet'
                    rules={[
                        {
                            required: true,
                            message: "Mức tối thiểu nắm giữ token trong ví",
                        },
                        {
                            type:"number",
                            min: 0,
                            message: "Mức tối thiểu nắm giữ token trong ví phải lớn hơn 0"
                        }
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập mức tối thiểu nắm giữ token trong ví'
                        controls={false}
                        size='large'
                        formatter={formatterInputNumber}
                        parser={(value) => parserInputNumber(value, precision)}
                        precision={precision}
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            <Col span={24}>
                <Form.Item
                    label='Địa chỉ contract'
                    name='contractAddress'
                    rules={[
                        { required: true, message: "Địa chỉ contract không được rỗng" },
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
                <Logo trigger={trigger} />
            </Col>
        </Row>
    );
};
export default TokenForm;
