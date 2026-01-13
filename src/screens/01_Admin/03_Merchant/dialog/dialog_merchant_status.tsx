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
import { useEffect } from "react";
// components
// hooks
import { useMerchant } from "@hooks";
// function
// constants
import { FORM } from "@contants";
import MerchantForm from "./component/merchant_form";
// styled

const { Title } = Typography;

const DialogMerchantStatus = () => {
    // -------------------------- VAR ---------------------------
    const { queryDialogStatus, handleDialogStatus, mutationChangeStatus } = useMerchant();
    const { data } = queryDialogStatus;
    const [form] = Form.useForm();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleDialogStatus(null);
        form.resetFields();
    };
    const handSubmit = () => {
        form.validateFields()
            .then((response) => {
                if(data?._id) {
                    const dataUpdate = {
                        id: data?._id,
                        info: {
                            status: response?.status,
                            reason: response?.reason
                        }
                    }
                    mutationChangeStatus.mutate(dataUpdate, {
                        onSuccess:() => {
                            handleClose()
                        }
                    })
                }
            })
            .catch((error) => console.log("Can not change status for Merchant", error));
    };
    
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if( data ) {
            form.setFieldsValue({
                name: `${data?.businessName}`,
                statusNow: data?.status,
                email: data?.email
            })
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[data])
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(data)}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Thay đổi trạng thái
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
                id={FORM.MERCHANT_STATUS}
            >
                <Row gutter={[24, 0]}>
                    <Col span={24}>
                        <MerchantForm status={data?.status} />
                    </Col>
                    <Col span={12}>
                        <Button
                            danger
                            className='w-full'
                            onClick={handleClose}
                            size="small"
                            disabled={mutationChangeStatus.isPending}
                        >
                            Đóng
                        </Button>
                    </Col>
                    <Col span={12}>
                        <Popconfirm
                            title='Thay đổi trạng thái Merchant'
                            description='Bạn có chắc chắn muốn thay đổi trạng thái không?'
                            okText='Xác nhận'
                            cancelText='Huỷ'
                            onConfirm={handSubmit}
                        >
                            <Button
                                type='primary'
                                className='w-full'
                                size="small"
                                disabled={mutationChangeStatus.isPending}
                                loading={mutationChangeStatus.isPending}
                            >
                                Xác nhận
                            </Button>
                        </Popconfirm>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};
export default DialogMerchantStatus;
