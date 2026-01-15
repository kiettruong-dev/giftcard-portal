// outsource
import { Col, Divider, Form, Input, Row, Select } from "antd";
// components
// hooks
// function
// constants
import { ACCOUNT_STATUS, type AccountStatusType } from "@contants";
// styled

const { TextArea } = Input

const MerchantForm = ({status}:{status: AccountStatusType | undefined}) => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    const optForStatus = {
        [ACCOUNT_STATUS.PENDING]: [
            { label: "Chờ xác nhận", value: ACCOUNT_STATUS.PENDING, disabled: true },
            { label: "Phê duyệt", value: ACCOUNT_STATUS.APPROVAL },
            { label: "Từ chối", value: ACCOUNT_STATUS.REJECTED }
        ],
        [ACCOUNT_STATUS.APPROVAL]: [
            { label: "Đã duyệt", value: ACCOUNT_STATUS.APPROVAL, disabled: true },
            { label: "Hoạt động", value: ACCOUNT_STATUS.ACTIVE },
        ],
        [ACCOUNT_STATUS.ACTIVE]: [
            { label: "Đang hoạt động", value: ACCOUNT_STATUS.ACTIVE, disabled: true },
            { label: "Ngừng hoạt động", value: ACCOUNT_STATUS.INACTIVE },
        ],
        [ACCOUNT_STATUS.INACTIVE]: [
            { label: "Ngừng hoạt động", value: ACCOUNT_STATUS.INACTIVE, disabled: true },
            { label: "Hoạt động", value: ACCOUNT_STATUS.ACTIVE },
        ],
        [ACCOUNT_STATUS.REJECTED]: [
            { label: "Từ chối", value: ACCOUNT_STATUS.REJECTED, disabled: true },
            { label: "Từ chối", value: ACCOUNT_STATUS.PENDING },
        ]
    }
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32, 0]}>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Form.Item label='Tên Merchant' name='name'>
                    <Input
                        placeholder='Nhập tên Merchant'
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
                        options={status ? optForStatus[status] : []}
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
                        options={status ? optForStatus[status] : []}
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
export default MerchantForm;
