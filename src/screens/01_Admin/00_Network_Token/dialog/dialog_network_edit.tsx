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
import { useState } from "react";
// components
import NetworkForm from "./component/network_form";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
import { FORM } from "@contants";
// styled

const { Title } = Typography;

const DialogNetworkEdit = () => {
    // -------------------------- VAR ---------------------------
    const { queryNetworkTokenDialog, handleChangeDialog } = useNetworkToken();
    const { data } = queryNetworkTokenDialog;
    const [form] = Form.useForm();
    // -------------------------- STATE -------------------------
    const [ trigger, setTrigger] = useState(0)
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleChangeDialog(null);
        form.resetFields();
        setTrigger(Date.now())
    };
    const handSubmit = () => {
        form.validateFields()
            .then((response) => {
                console.log(response)
            })
            .catch((error) => console.log("Can not edit network", error));
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "NETWORK" && data?.action === "EDIT"}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Chỉnh sửa Network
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
                id={FORM.NETWORK_EDIT}
            >
                <Row gutter={[24, 0]}>
                    <Col span={24}>
                        <NetworkForm trigger={trigger} />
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
                            title='Chỉnh sửa Network'
                            description='Bạn có chắc chắn muốn chỉnh sửa Network không?'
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
export default DialogNetworkEdit;
