// outsource
import { SERVICE, type ServiceType } from "@contants";
import { Col, Form, Input, InputNumber, Row, Select } from "antd";
// components
import { Service } from "@components";
// hooks
// function
// constants
// styled
const FeeForm = () => {
    // -------------------------- VAR ---------------------------
    const [form] = Form.useForm();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const optionsService = Object.keys(SERVICE).map((key) => ({
        label: <Service status={key as ServiceType} useColor={false} />,
        value: key,
    }));
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32, 0]}>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Chức năng'
                    name='service'
                    rules={[
                        {
                            required: true,
                            message: "Chức năng không được rỗng",
                        },
                    ]}
                >
                    <Select
                        size='large'
                        options={optionsService}
                        placeholder='Chọn chức năng cần cấu hình'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Loại token'
                    name='currency'
                    rules={[
                        {
                            required: true,
                            message: "Loại token không được rỗng",
                        },
                    ]}
                >
                    <Input
                        placeholder='Nhập tên token'
                        size='large'
                        className='w-full'
                    />
                </Form.Item>
            </Col>

            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    name='minFee'
                    label='Mức phí tối thiểu'
                    rules={[
                        {
                            required: true,
                            message: "Vui lòng nhập mức phí tối thiểu",
                        },
                        {
                            validator: (_, value) =>
                                value < 0
                                    ? Promise.reject(
                                          "Mức phí tối thiểu không được âm"
                                      )
                                    : Promise.resolve(),
                        },
                    ]}
                >
                    <InputNumber<number>
                        className='w-full'
                        controls={false}
                        min={0}
                        formatter={(value) =>
                            `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        }
                        parser={(value) =>
                            Number(value?.replace(/\$\s?|(,*)/g, ""))
                        }
                        size='large'
                        placeholder='Nhập mức phí tối thiểu'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    name='maxFee'
                    label='Mức phí tối đa'
                    dependencies={["minFee"]}
                    rules={[
                        {
                            required: true,
                            message: "Vui lòng nhập mức phí tối đa",
                        },
                        {
                            validator: (_, value) => {
                                const minFee = form.getFieldValue("minFee");
                                if (value < 0) {
                                    return Promise.reject(
                                        "Mức phí tối đa không được âm"
                                    );
                                }
                                if (
                                    typeof minFee === "number" &&
                                    value <= minFee
                                ) {
                                    return Promise.reject(
                                        "Mức phí tối đa phải lớn hơn mức phí tối thiểu"
                                    );
                                }
                                return Promise.resolve();
                            },
                        },
                    ]}
                >
                    <InputNumber<number>
                        className='w-full'
                        controls={false}
                        min={0}
                        formatter={(value) =>
                            `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        }
                        parser={(value) =>
                            Number(value?.replace(/\$\s?|(,*)/g, ""))
                        }
                        size='large'
                        placeholder='Nhập mức phí tối đa'
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Phí'
                    name='feePercent'
                    rules={[
                        {
                            required: true,
                            message: "Vui lòng nhập phần trăm phí",
                        },
                    ]}
                >
                    <InputNumber
                        size='large'
                        placeholder='Nhập phần trăm phí'
                        className='w-full'
                        min={0}
                        max={100}
                        step={0.1}
                        suffix='%'
                    />
                </Form.Item>
            </Col>
        </Row>
    );
};

export default FeeForm;
