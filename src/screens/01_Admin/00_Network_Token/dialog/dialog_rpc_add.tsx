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
import RpcForm from "./component/rpc_form";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
import { FORM } from "@contants";
import { useEffect } from "react";
// styled

const { Title } = Typography;

const DialogRpcAdd = () => {
    // -------------------------- VAR ---------------------------
    const { queryRpcDialog, handleRpcDialog, mutationRpcAdd } = useNetworkToken();
    const { data } = queryRpcDialog;
    const [form] = Form.useForm();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleRpcDialog(null);
        form.resetFields();
    };
    const handSubmit = () => {
        form.validateFields()
            .then((response) => {
                if( data?.chainId) {
                    const dataCreate = {
                        id: data?.chainId,
                        info: {
                            url: response?.url,
                            priority: response?.priority
                        }
                    }
                    mutationRpcAdd.mutate(dataCreate)
                }
            })
            .catch((error) => console.log("Can not add rpc", error));
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    useEffect(() => {
        if(!mutationRpcAdd.isPending && mutationRpcAdd.isSuccess){
            handleClose()
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[mutationRpcAdd.isPending, mutationRpcAdd.isSuccess])
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(data?.chainId) && data?.rpc === undefined}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Thêm RPC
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
                id={FORM.NETWORK_RPC_ADD}
            >
                <Row gutter={[24, 0]}>
                    <Col span={24}>
                        <RpcForm isNotPageEdit />
                    </Col>
                    <Col span={12}>
                        <Button
                            danger
                            className='w-full'
                            onClick={handleClose}
                            size="small"
                            disabled={mutationRpcAdd.isPending}
                        >
                            Đóng
                        </Button>
                    </Col>
                    <Col span={12}>
                        <Popconfirm
                            title='Thêm RPC'
                            description='Bạn có chắc chắn muốn thêm RPC không?'
                            okText='Xác nhận'
                            cancelText='Huỷ'
                            onConfirm={handSubmit}
                        >
                            <Button
                                type='primary'
                                className='w-full'
                                size="small"
                                disabled={mutationRpcAdd.isPending}
                                loading={mutationRpcAdd.isPending}
                            >
                                Thêm RPC
                            </Button>
                        </Popconfirm>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};
export default DialogRpcAdd;
