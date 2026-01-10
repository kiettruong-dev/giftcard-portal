// outsource
import { Col, Divider, Form, Input, Row, Select } from "antd";
// components]
// hooks
// function
// constants
import { ACCOUNT_STATUS, type AccountStatusType } from "@contants";
import { useMemo } from "react";
// styled

const { TextArea } = Input

const UserForm = ({status}:{status: AccountStatusType | undefined}) => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    const optForStatus = useMemo(() => {
        return [
            { label: "Đang hoạt động", value: ACCOUNT_STATUS.ACTIVE },
            { label: "Ngừng hoạt động", value: ACCOUNT_STATUS.INACTIVE },
            { label: "Chờ xác nhận", value: ACCOUNT_STATUS.PENDING_VERIFICATION },
        ]
    },[])
    const renderOpt = useMemo(() => {
        return optForStatus.map(( item ) => {
            return {
                ...item,
                disabled: item?.value as string === status
            }
        })
    },[optForStatus, status])
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32, 0]}>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item label='Tên người dùng' name='name'>
                    <Input
                        placeholder='Nhập tên người dùng'
                        size='large'
                        className='w-full'
                        readOnly
                    />
                </Form.Item>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item label='Email' name='email'>
                    <Input
                        placeholder='Nhập email'
                        size='large'
                        className='w-full'
                        readOnly
                    />
                </Form.Item>
            </Col>
            <Col span={24}>
                <Form.Item
                    label='Trạng thái hiện tại'
                    name='statusNow'
                    rules={[
                        { required: true, message: "Trạng thái không được rỗng" },
                    ]}
                >
                    <Select
                        className='w-full'
                        size='large'
                        placeholder="Chọn trạng thái"
                        options={optForStatus}
                        disabled
                    />
                </Form.Item>
            </Col>
            <Divider>Thay đổi trạng thái mới</Divider>
            <Col span={24}>
                <Form.Item
                    label='Trạng thái mới'
                    name='status'
                    rules={[
                        { required: true, message: "Trạng thái không được rỗng" },
                    ]}
                >
                    <Select
                        className='w-full'
                        size='large'
                        placeholder="Chọn trạng thái"
                        options={renderOpt}
                    />
                </Form.Item>
            </Col>
            <Col span={24}>
                <Form.Item
                    label='Lý do'
                    name='reason'
                    rules={[
                        { required: true, message: "Lý do không được rỗng" },
                        { type: "string", max: 256, message: "Lý do không được quá 256 ký tự"}
                    ]}
                >
                    <TextArea rows={3} className="w-full" placeholder="Nhập lý do thay đổi trạng thái" />
                </Form.Item>
            </Col>
        </Row>
    );
};
export default UserForm;
