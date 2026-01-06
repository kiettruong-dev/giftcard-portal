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
import NetworkAdd from "./component/network_add";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
import { FORM } from "@contants";
// styled

const { Title } = Typography;

const DialogNetworkAdd = () => {
    // -------------------------- VAR ---------------------------
    const { queryNetworkTokenDialogAdd, handleChangeDialogAdd } = useNetworkToken();
    const { data } = queryNetworkTokenDialogAdd;
    const [form] = Form.useForm();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleChangeDialogAdd(null);
        form.resetFields();
    };
    const handSubmit = () => {
        form.validateFields()
            .then((response) => {
                console.log(response)
            })
            .catch((error) => console.log("Can not create new network", error));
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(data)}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Thêm Network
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
                id={FORM.NETWORK_ADD}
            >
                <Row gutter={[24, 0]}>
                    <Col span={24}>
                        <NetworkAdd />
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
                            title='Thêm Network mới'
                            description='Bạn có chắc chắn muốn thêm Network mới không?'
                            okText='Xác nhận'
                            cancelText='Huỷ'
                            onConfirm={handSubmit}
                        >
                            <Button
                                type='primary'
                                className='w-full'
                                size="small"
                            >
                                Thêm mới
                            </Button>
                        </Popconfirm>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};
export default DialogNetworkAdd;
