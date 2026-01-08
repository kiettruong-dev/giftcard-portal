// outsource
import {
    Button,
    Col,
    Form,
    Modal,
    Popconfirm,
    Row,
    Typography,
    message
} from "antd";
import { useEffect, useState } from "react";
import { IoCloseCircleOutline } from "react-icons/io5";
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
    const { queryNetworkTokenDialog, handleChangeDialog, mutationNetworkEdit } = useNetworkToken();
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
                if( data?.data?._id ) {
                    const formData = new FormData();
                    formData.append("chainName", response?.chainName );
                    formData.append("chainId", response?.chainId );
                    formData.append("rpcScan", response?.rpcScan );
                    formData.append("explorerUrl", response?.explorerUrl );
                    formData.append("paymentContractAddress", response?.paymentContractAddress );
                    formData.append("startBlock", response?.startBlock );
                    formData.append("nativeBalanceThreshold", response?.nativeBalanceThreshold );
                    formData.append("symbol", response?.symbol );
                    formData.append("isTestnet", response?.isTestnet );
                    formData.append("isActive", response?.isActive );
                    formData.append("lastScannedBlock", response?.lastScannedBlock );
                    if( response?.logo !== data?.data?.logoUrl ) {
                        formData.append("logo", response?.logo?.originFileObj);
                    }
                    const dataUpdate = {
                        id: data?.data?._id,
                        info: formData
                    }
                    mutationNetworkEdit.mutate(dataUpdate)
                } else {
                    message.warning("Không tìm thấy Network. Vui lòng thử lại!")
                }
                
            })
            .catch((error) => console.log("Can not edit network", error));
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        form.setFieldsValue({
            chainId: data?.data?.chainId,
            chainName: data?.data?.chainName,
            explorerUrl: data?.data?.explorerUrl,
            isTestnet: data?.data?.isTestnet,
            lastScannedBlock: data?.data?.lastScannedBlock,
            logo: data?.data?.logoUrl,
            nativeBalanceThreshold: data?.data?.nativeBalanceThreshold,
            paymentContractAddress: data?.data?.paymentContractAddress,
            rpcs: data?.data?.rpcs,
            rpcScan: data?.data?.rpcScan,
            startBlock: data?.data?.startBlock,
            symbol: data?.data?.symbol,
            isActive: data?.data?.isActive
        })
    },[data?.data, form])

    useEffect(() => {
        if( !mutationNetworkEdit.isPending && mutationNetworkEdit.isSuccess ) {
            handleClose()
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[mutationNetworkEdit.isPending, mutationNetworkEdit.isSuccess])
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
                        <NetworkForm 
                            trigger={trigger} 
                            imgUrl={data?.data?.logoUrl} 
                            isPageEdit 
                        />
                    </Col>
                    <Col span={12}>
                        <Button
                            danger
                            className='w-full'
                            onClick={handleClose}
                            size="small"
                            disabled={mutationNetworkEdit.isPending}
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
                                disabled={mutationNetworkEdit.isPending}
                                loading={mutationNetworkEdit.isPending}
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
