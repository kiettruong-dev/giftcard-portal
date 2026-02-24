// outsource
import { Button, Col, Form, Modal, Popconfirm, Row, Typography } from "antd";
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

const DialogTokenAdd = () => {
    // -------------------------- VAR ---------------------------
    const { queryNetworkTokenDialog, handleChangeDialog, mutationTokenAdd } =
        useNetworkToken();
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
                const formData = new FormData();
                formData.append("chainId", response?.chainId);
                formData.append("isTestnet", response?.isTestnet);
                formData.append("tokenAddress", response?.tokenAddress);
                formData.append("logo", response?.logo?.originFileObj);
                formData.append("decimals", response?.decimals);
                formData.append("symbol", response?.symbol);
                formData.append("minVoucherAmount", response?.minVoucherAmount);
                formData.append("maxVoucherAmount", response?.maxVoucherAmount);
                formData.append("walletMinBalance", response?.walletMinBalance);
                formData.append("walletMaxBalance", response?.walletMaxBalance);
                mutationTokenAdd.mutate(formData, {
                    onSuccess: () => {
                        handleClose();
                    },
                });
            })
            .catch((error) => console.log("Can not create new token", error));
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "TOKEN" && data?.action === "ADD"}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Thêm Token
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
                id={FORM.TOKEN_ADD}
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
                            size='small'
                        >
                            Đóng
                        </Button>
                    </Col>
                    <Col span={12}>
                        <Popconfirm
                            title='Thêm Token mới'
                            description='Bạn có chắc chắn muốn thêm Token mới không?'
                            okText='Xác nhận'
                            cancelText='Huỷ'
                            onConfirm={handSubmit}
                        >
                            <Button
                                type='primary'
                                className='w-full'
                                size='small'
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
export default DialogTokenAdd;
