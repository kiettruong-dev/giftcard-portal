// outsource
import { Button, Col, Form, Modal, Popconfirm, Row } from "antd";
import Title from "antd/es/typography/Title";
import { IoCloseCircleOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
// components
import FeeForm from "./components/fee_form";
import FeeDetail from "./components/fee_detail";
// hooks
import { useFee } from "@hooks";
// function
// constants
import { FORM } from "@contants";
// styled

const DialogFeeEdit = () => {
    // -------------------------- VAR ---------------------------
    const [form] = Form.useForm();
    const {
        handleChangeDialog,
        queryFeeDialog,
        useFeeDetail,
        mutationFeeEdit,
    } = useFee();
    const { data } = queryFeeDialog;
    const { data: feeDetailData } = useFeeDetail(data?.data?._id);
    // -------------------------- STATE -------------------------
    const [isEdit, setIsEdit] = useState(false);
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleChangeDialog(null);
    };
    const handleSubmit = () => {
        form.validateFields().then((values) => {
            const maxFee = Number(values.maxFee);
            const minFee = Number(values.minFee);
            mutationFeeEdit.mutate(
                {
                    id: data?.data?._id,
                    info: {
                        ...values,
                        maxFee,
                        minFee,
                    },
                },
                {
                    onSuccess: () => {
                        handleClose();
                        setIsEdit(false);
                    },
                }
            );
        });
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if (feeDetailData) form.setFieldsValue(feeDetailData);
    }, [feeDetailData, form]);
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "FEE" && data?.action === "EDIT"}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Chi Tiết Cấu Hình Phí
                </Title>
            }
            footer={null}
            width={768}
            closeIcon={<IoCloseCircleOutline size={36} />}
            onCancel={handleClose}
        >
            {isEdit ? (
                <Form
                    layout='vertical'
                    form={form}
                    requiredMark={false}
                    id={FORM.FEE_EDIT}
                >
                    <Row gutter={[24, 0]}>
                        <Col span={24}>
                            <FeeForm />
                        </Col>
                        <Col span={12}>
                            <Button
                                danger
                                className='w-full'
                                onClick={() => setIsEdit(false)}
                                size='small'
                                disabled={mutationFeeEdit.isPending}
                            >
                                Huỷ
                            </Button>
                        </Col>
                        <Col span={12}>
                            <Popconfirm
                                title='Sửa cấu hình phí'
                                description='Bạn có chắc chắn muốn sửa cấu hình phí không?'
                                okText='Xác nhận'
                                cancelText='Huỷ'
                                onConfirm={handleSubmit}
                            >
                                <Button
                                    type='primary'
                                    className='w-full'
                                    size='small'
                                    disabled={mutationFeeEdit.isPending}
                                    loading={mutationFeeEdit.isPending}
                                >
                                    Xác Nhận
                                </Button>
                            </Popconfirm>
                        </Col>
                    </Row>
                </Form>
            ) : (
                <FeeDetail data={feeDetailData} setIsEdit={setIsEdit} />
            )}
        </Modal>
    );
};

export default DialogFeeEdit;
