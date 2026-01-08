// outsource
import { Button, Col, Form, Input, InputNumber, Row } from "antd";
import { FaPlus } from "react-icons/fa";
import { FiMinusCircle } from "react-icons/fi";
// components
// hooks
// function
// constants
// styled

const Rpcs = () => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Form.Item required label='Danh sách RPC'>
            <Form.List name='rpcs'>
                {(fields, { add, remove }) => (
                    <>
                        {fields.map(({ key, name, ...restField }) => (
                            <Row
                                key={key}
                                gutter={[24, 0]}
                                justify='space-between'
                                align='top'
                            >
                                <Col span={24}>
                                    <Row gutter={[24, 0]} align='top'>
                                        <Col
                                            style={{
                                                width: "calc(100% - 85px)",
                                            }}
                                        >
                                            <Row gutter={[24, 0]}>
                                                <Col
                                                    xl={18}
                                                    lg={18}
                                                    md={18}
                                                    xs={18}
                                                >
                                                    <Form.Item
                                                        label={null}
                                                        {...restField}
                                                        name={[name, "url"]}
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "RPC không được rỗng",
                                                            },
                                                            {
                                                                type: "string",
                                                                max: 256,
                                                                message:
                                                                    "RPC không quá 256 ký tự",
                                                            },
                                                        ]}
                                                    >
                                                        <Input
                                                            placeholder='Nhập RPC'
                                                            className='w-full'
                                                            size='large'
                                                        />
                                                    </Form.Item>
                                                </Col>
                                                <Col
                                                    xl={6}
                                                    lg={6}
                                                    md={6}
                                                    xs={6}
                                                >
                                                    <Form.Item
                                                        label={null}
                                                        {...restField}
                                                        name={[
                                                            name,
                                                            "priority",
                                                        ]}
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Độ ưu tien không được rỗng",
                                                            },
                                                            {
                                                                type: "string",
                                                                min: 0,
                                                                message:
                                                                    "Độ ưu tiên phải lớn hơn 0",
                                                            },
                                                        ]}
                                                    >
                                                        <InputNumber
                                                            placeholder='Nhập độ ưu tiên'
                                                            className='w-full'
                                                            size='large'
                                                            precision={0}
                                                            controls={false}
                                                        />
                                                    </Form.Item>
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col flex='26px'>
                                            <Button
                                                type='text'
                                                size='large'
                                                danger
                                                onClick={() => remove(name)}
                                            >
                                                <FiMinusCircle size={22} />
                                            </Button>
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                        ))}
                        <Form.Item>
                            <Button
                                type='text'
                                size='large'
                                onClick={() => add()}
                                disabled={fields?.length >= 5}
                            >
                                <FaPlus size={22} />
                            </Button>
                        </Form.Item>
                    </>
                )}
            </Form.List>
        </Form.Item>
    );
};
export default Rpcs;
