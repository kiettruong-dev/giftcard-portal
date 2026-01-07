// outsource
import {
    Button,
    Col,
    Form,
    Modal,
    Popconfirm,
    Row,
    Typography
} from "antd";
import { IoCloseCircleOutline } from "react-icons/io5";
// components
import TokenForm from "./component/token_form";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
import { FORM } from "@contants";
// styled

const { Title } = Typography;

const DialogTokenEdit = () => {
    // -------------------------- VAR ---------------------------
    const { queryNetworkTokenDialog, handleChangeDialog } = useNetworkToken();
    const { data } = queryNetworkTokenDialog;
    const [form] = Form.useForm();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleChangeDialog(null);
        form.resetFields();
    };
    const handSubmit = () => {
        form.validateFields()
            .then((response) => {
                console.log(response)
            })
            .catch((error) => console.log("Can not create new token", error));
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "TOKEN" && data?.action === "EDIT"}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Chỉnh sửa Token
                </Title>
            }
            footer={null}
            width={768}
            closeIcon={<IoCloseCircleOutline size={36} />}
            onCancel={handleClose}
        >
            <Form
                layout='vertical'
                form={form}
                requiredMark={false}
                id={FORM.TOKEN_EDIT}
            >
                <Row gutter={[24, 0]}>
                    <Col span={24}>
                        <TokenForm />
                    </Col>
                    <Col span={12}>
                        <Button
                            danger
                            className='w-full'
                            onClick={handleClose}
                            size="small"
                        >
                            Đóng
                        </Button>
                    </Col>
                    <Col span={12}>
                        <Popconfirm
                            title='Chỉnh sửa Token'
                            description='Bạn có chắc chắn muốn chỉnh sửa Token không?'
                            okText='Xác nhận'
                            cancelText='Huỷ'
                            onConfirm={handSubmit}
                        >
                            <Button
                                type='primary'
                                className='w-full'
                                size="small"
                            >
                                Chỉnh sửa
                            </Button>
                        </Popconfirm>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};
export default DialogTokenEdit;
