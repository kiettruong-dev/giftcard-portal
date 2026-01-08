// outsource
import { Col, Form, Input, InputNumber, Row, Select } from "antd";
// components]
// hooks
// function
// constants
// styled

const RpcForm = ({ isNotPageEdit }: { isNotPageEdit?: boolean }) => {
    // -------------------------- VAR ---------------------------
    const option = [
        { label: "Đang hoạt động", value: true },
        { label: "Ngừng hoạt động", value: false },
    ];
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32, 0]}>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item
                    label='Độ ưu tiên'
                    name='priority'
                    rules={[
                        {
                            required: true,
                            message: "Độ ưu tiên không được rỗng",
                        },
                        {
                            type: 'number',
                            min: 1,
                            message: "Độ ưu tiên phải lớn hơn 1"
                        },
                        {
                            type: 'number',
                            max: 5,
                            message: "Độ ưu tiên phải nhỏ hơn hoặc bằng 5"
                        }
                    ]}
                >
                    <InputNumber
                        placeholder='Nhập độ ưu tiên'
                        controls={false}
                        size='large'
                        precision={0}
                        className='w-full'
                    />
                </Form.Item>
            </Col>
            {!isNotPageEdit && (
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
                    label='RPC'
                    name='url'
                    rules={[
                        { required: true, message: "RPC không được rỗng" },
                        {
                            type: "string",
                            max: 256,
                            message: "RPC không quá 256 ký tự",
                        },
                    ]}
                >
                    <Input
                        placeholder='Nhập RPC'
                        size='large'
                        className='w-full'
                    />
                </Form.Item>
            </Col>
        </Row>
    );
};
export default RpcForm;
