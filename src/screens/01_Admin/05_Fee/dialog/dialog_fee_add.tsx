// outsource
import { Button, Col, Form, Modal, Popconfirm, Row } from "antd";
import Title from "antd/es/typography/Title";
import { IoCloseCircleOutline } from "react-icons/io5";
// components
// hooks
import { useFee } from "@hooks";
import { FORM } from "@contants";
import FeeForm from "./components/fee_form";
// function
// constants
// styled

const DialogFeeAdd = () => {
    // -------------------------- VAR ---------------------------
    const [form] = Form.useForm();
    const { handleChangeDialog, queryFeeDialog, mutationFeeAdd } = useFee();
    const { data } = queryFeeDialog;
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleChangeDialog(null);
        form.resetFields();
    };
    const handSubmit = () => {
        form.validateFields().then((response) => {
            mutationFeeAdd.mutate(response, {
                onSuccess: () => {
                    handleClose();
                },
            });
        });
    };

    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "FEE" && data?.action === "ADD"}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Thêm Cấu Hình Phí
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
                id={FORM.FEE_ADD}
            >
                <Row gutter={[24, 0]}>
                    <Col span={24}>
                        <FeeForm />
                    </Col>
                    <Col span={12}>
                        <Button
                            danger
                            className='w-full'
                            onClick={handleClose}
                            size='small'
                            disabled={mutationFeeAdd.isPending}
                        >
                            Đóng
                        </Button>
                    </Col>
                    <Col span={12}>
                        <Popconfirm
                            title='Thêm cấu hình mới'
                            description='Bạn có chắc chắn muốn thêm cấu hình mới không?'
                            okText='Xác nhận'
                            cancelText='Huỷ'
                            onConfirm={handSubmit}
                        >
                            <Button
                                type='primary'
                                className='w-full'
                                size='small'
                                disabled={mutationFeeAdd.isPending}
                                loading={mutationFeeAdd.isPending}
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

export default DialogFeeAdd;
