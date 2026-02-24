import { useSystem } from "@hooks";
import { Button, Flex, Form, Input, Modal } from "antd";
import { useForm } from "antd/es/form/Form";
import TextArea from "antd/es/input/TextArea";
import Title from "antd/es/typography/Title";
import { IoCloseCircleOutline } from "react-icons/io5";
// outsource
// components
// hooks
// function
// constants
// styled

const DialogConfirmStatus = () => {
    // -------------------------- VAR ---------------------------
    const [form] = useForm();
    const { handleChangeDialog, queryFeatureDialog, mutationChangeStatus } =
        useSystem();
    const data = queryFeatureDialog.data;
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        form.resetFields();
        handleChangeDialog(null);
    };
    const onSubmit = () => {
        form.validateFields().then((values) => {
            mutationChangeStatus.mutate(
                {
                    id: data?.data?.id as string,
                    isEnable: data?.data?.isEnable as boolean,
                    password: values.password,
                    reason: values.reason,
                },
                {
                    onSuccess: () => {
                        handleClose();
                    },
                }
            );
        });
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "FEATURE" && data?.action === "CONFIRM"}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Xác Nhận Trạng Thái
                </Title>
            }
            footer={null}
            width={768}
            closeIcon={<IoCloseCircleOutline size={36} />}
            onCancel={handleClose}
        >
            <Form form={form}>
                <Flex vertical gap={32} style={{ marginTop: "24px" }}>
                    <Form.Item
                        name='reason'
                        rules={[
                            {
                                required: true,
                                message:
                                    "Vui lòng nhập lý do thay đổi trạng thái",
                            },
                            {
                                min: 10,
                                message:
                                    "Lý do thay đổi trạng thái phải có ít nhất 10 ký tự",
                            },
                            {
                                max: 255,
                                message:
                                    "Lý do thay đổi trạng thái không được vượt quá 255 ký tự",
                            },
                        ]}
                    >
                        <TextArea
                            maxLength={255}
                            minLength={10}
                            placeholder='Vui lòng nhập lý do thay đổi trạng thái, tối thiểu 10 ký tự'
                            count={{
                                show: true,
                            }}
                            rows={4}
                            allowClear
                            size='large'
                        />
                    </Form.Item>
                    <Form.Item
                        name='password'
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng nhập mật khẩu để xác nhận",
                            },
                        ]}
                    >
                        <Input
                            size='large'
                            placeholder='Vui lòng nhập mật khẩu để xác nhận'
                        />
                    </Form.Item>
                    <Flex gap={16} className='w-full'>
                        <Button
                            danger
                            size='medium'
                            className='w-full'
                            onClick={handleClose}
                        >
                            Hủy Thay Đổi
                        </Button>
                        <Button
                            onClick={onSubmit}
                            type='primary'
                            size='medium'
                            className='w-full'
                        >
                            Xác Nhận
                        </Button>
                    </Flex>
                </Flex>
            </Form>
        </Modal>
    );
};

export default DialogConfirmStatus;
