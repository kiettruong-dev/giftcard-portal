// outsource
import { Button, Col, Form, Modal, Popconfirm, Row, Typography } from "antd";
import { IoCloseCircleOutline } from "react-icons/io5";
import { useEffect } from "react";
// components
import RpcForm from "./component/rpc_form";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
import { FORM } from "@contants";
// styled

const { Title } = Typography;

const DialogRpcEdit = () => {
    // -------------------------- VAR ---------------------------
    const { queryRpcDialog, handleRpcDialog, mutationRpcEdit } = useNetworkToken();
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
                if( data?.chainId && data?.rpc?._id ) {
                    const dataEdit = {
                        id: data?.chainId,
                        rpcs: data.rpc?._id,
                        info: {
                            url: response?.url,
                            priority: response?.priority,
                            isActive: response?.isActive
                        }
                    }
                    mutationRpcEdit.mutate(dataEdit)
                }
            })
            .catch((error) => console.log("Can not edit rpc", error));
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if (data?.rpc) {
            form.setFieldsValue({
                priority: data?.rpc.priority,
                url: data?.rpc.url,
                isActive: data?.rpc.isActive,
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data]);

    useEffect(() => {
        if(!mutationRpcEdit.isPending && mutationRpcEdit.isSuccess) {
            handleClose()
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[mutationRpcEdit.isPending, mutationRpcEdit.isSuccess])
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(data?.chainId) && Boolean(data?.rpc)}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Chỉnh sửa RPC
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
                id={FORM.NETWORK_RPC_EDIT}
            >
                <Row gutter={[24, 0]}>
                    <Col span={24}>
                        <RpcForm />
                    </Col>
                    <Col span={12}>
                        <Button
                            danger
                            className='w-full'
                            onClick={handleClose}
                            size='small'
                            disabled={mutationRpcEdit.isPending}
                        >
                            Đóng
                        </Button>
                    </Col>
                    <Col span={12}>
                        <Popconfirm
                            title='Chỉnh sửa RPC'
                            description='Bạn có chắc chắn muốn chỉnh sửa RPC không?'
                            okText='Xác nhận'
                            cancelText='Huỷ'
                            onConfirm={handSubmit}
                        >
                            <Button
                                type='primary'
                                className='w-full'
                                size='small'
                                disabled={mutationRpcEdit.isPending}
                                loading={mutationRpcEdit.isPending}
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
export default DialogRpcEdit;
