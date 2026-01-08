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
import { useEffect, useState } from "react";
// components
import NetworkForm from "./component/network_form";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
import { FORM } from "@contants";
// styled

const { Title } = Typography;

const DialogNetworkAdd = () => {
    // -------------------------- VAR ---------------------------
    const { queryNetworkTokenDialog, handleChangeDialog, mutationNetworkAdd } = useNetworkToken();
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
                const rpcs = response?.rpcs
                const formData = new FormData();
                formData.append("chainName", response?.chainName );
                formData.append("chainId", response?.chainId );
                formData.append("rpcScan", response?.rpcScan );
                formData.append("logo", response?.logo?.originFileObj);
                formData.append("explorerUrl", response?.explorerUrl );
                formData.append("paymentContractAddress", response?.paymentContractAddress );
                formData.append("startBlock", response?.startBlock );
                formData.append("nativeBalanceThreshold", response?.nativeBalanceThreshold );
                formData.append("symbol", response?.symbol );
                formData.append("isTestnet", response?.isTestnet );
                rpcs.forEach((value) => {
                    formData.append("rpcs[]", value);
                });
                mutationNetworkAdd.mutate(formData)
            })
            .catch((error) => console.log("Can not create new network", error));
    };
    
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    useEffect(() => {
        if( !mutationNetworkAdd.isPending && mutationNetworkAdd.isSuccess) {
            handleClose()
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[mutationNetworkAdd.isPending, mutationNetworkAdd.isSuccess])
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "NETWORK" && data?.action === "ADD"}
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
                        <NetworkForm trigger={trigger} />
                    </Col>
                    <Col span={12}>
                        <Button
                            danger
                            className='w-full'
                            onClick={handleClose}
                            size="small"
                            disabled={mutationNetworkAdd.isPending}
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
                                disabled={mutationNetworkAdd.isPending}
                                loading={mutationNetworkAdd.isPending}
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
