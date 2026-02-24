// outsource
import {
    Button,
    Col,
    Form,
    Modal,
    Popconfirm,
    Row,
    Typography,
    message,
} from "antd";
import { IoCloseCircleOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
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
    const { queryNetworkTokenDialog, handleChangeDialog, mutationTokenEdit } =
        useNetworkToken();
    const { data } = queryNetworkTokenDialog;
    const [form] = Form.useForm();
    // -------------------------- STATE -------------------------
    const [trigger, setTrigger] = useState(0);
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleChangeDialog(null);
        form.resetFields();
        setTrigger(Date.now());
    };
    const handSubmit = () => {
        form.validateFields()
            .then((response) => {
                if (data?.data?._id) {
                    const formData = new FormData();
                    formData.append("chainId", response?.chainId);
                    formData.append("isTestnet", response?.isTestnet);
                    formData.append("tokenAddress", response?.tokenAddress);
                    formData.append("decimals", response?.decimals);
                    formData.append("symbol", response?.symbol);
                    formData.append(
                        "minVoucherAmount",
                        response?.minVoucherAmount
                    );
                    formData.append(
                        "maxVoucherAmount",
                        response?.maxVoucherAmount
                    );
                    formData.append(
                        "walletMinBalance",
                        response?.walletMinBalance
                    );
                    formData.append(
                        "walletMaxBalance",
                        response?.walletMaxBalance
                    );
                    formData.append("isActive", response?.isActive);
                    if (response?.logo !== data?.data?.logoUrl) {
                        formData.append("logo", response?.logo?.originFileObj);
                    }
                    const dataUpdate = {
                        id: data?.data?._id,
                        info: formData,
                    };
                    mutationTokenEdit.mutate(dataUpdate, {
                        onSuccess: () => {
                            handleClose();
                        },
                    });
                } else {
                    message.warning(
                        "Không tìm thấy Network. Vui lòng thử lại!"
                    );
                }
            })
            .catch((error) => console.log("Can not create new token", error));
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if (data) {
            form.setFieldsValue({
                chainId: data?.data?.chain?.chainId,
                isTestnet: data?.data?.isTestnet,
                tokenAddress: data?.data?.tokenAddress,
                logo: data?.data?.logo,
                decimals: data?.data?.decimals,
                symbol: data?.data?.symbol,
                minVoucherAmount: data?.data?.minVoucherAmount,
                maxVoucherAmount: data?.data?.maxVoucherAmount,
                walletMinBalance: data?.data?.walletMinBalance,
                walletMaxBalance: data?.data?.walletMaxBalance,
                isActive: data?.data?.isActive,
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data]);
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
                        <TokenForm
                            isPageEdit
                            trigger={trigger}
                            imgUrl={data?.data?.logoUrl}
                        />
                    </Col>
                    <Col span={12}>
                        <Button
                            danger
                            className='w-full'
                            onClick={handleClose}
                            size='small'
                            disabled={mutationTokenEdit.isPending}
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
                                size='small'
                                disabled={mutationTokenEdit.isPending}
                                loading={mutationTokenEdit.isPending}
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
