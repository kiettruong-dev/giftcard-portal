// outsource
import dayjs from "dayjs";
import { useVoucher } from "@hooks";
import { VoucherStatus } from "@components";
import { FORMAT_DATE } from "@contants";
import { formatNumber, useTruncate } from "@utils";
import { Col, Flex, Image, Modal, Row, Tooltip, Typography } from "antd";
import { IoCloseCircleOutline } from "react-icons/io5";
// components
// hooks
// function
// constants
// styled
const { Title, Text } = Typography;

const DialogVoucherDetail = () => {
    // -------------------------- VAR ---------------------------
    const { queryDialogDetail, handleDialogDetail } = useVoucher();
    const { data } = queryDialogDetail;
    const voucherData = data?.data;
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "VOUCHER"}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Chi Tiết Voucher
                </Title>
            }
            footer={null}
            width={768}
            closeIcon={<IoCloseCircleOutline size={36} />}
            onCancel={() => handleDialogDetail(null)}
        >
            <Row gutter={[24, 32]} className='mt-16'>
                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>ID</Text>
                        <Tooltip title={voucherData?._id}>
                            <Text strong copyable={{ text: voucherData?._id }}>
                                {useTruncate(voucherData?._id, 3, 3)}
                            </Text>
                        </Tooltip>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Code</Text>
                        <Tooltip title={voucherData?.code}>
                            <Text strong copyable={{ text: voucherData?.code }}>
                                {useTruncate(voucherData?.code, 3, 3)}
                            </Text>
                        </Tooltip>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Trạng thái</Text>
                        {voucherData?.status ? (
                            <VoucherStatus
                                status={voucherData?.status}
                                variant='button'
                            />
                        ) : (
                            <Text strong>-</Text>
                        )}
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Mệnh giá</Text>
                        <Text strong>
                            {voucherData?.price
                                ? `${formatNumber(voucherData?.price)} ${voucherData?.token?.symbol || ""}`
                                : "-"}
                        </Text>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Token</Text>
                        <Flex align='center' gap={6}>
                            {voucherData?.token && (
                                <Image
                                    width={24}
                                    preview={false}
                                    alt='chain'
                                    src={voucherData?.token?.logoUrl}
                                />
                            )}
                            <Text>{voucherData?.token?.symbol}</Text>
                        </Flex>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Chain</Text>
                        <Flex align='center' gap={6}>
                            {voucherData?.chain && (
                                <Image
                                    width={24}
                                    preview={false}
                                    alt='chain'
                                    src={voucherData?.chain?.logoUrl}
                                />
                            )}
                            <Text>{voucherData?.chain?.chainName || "-"}</Text>
                        </Flex>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Merchant</Text>
                        <Text strong>{voucherData?.merchant?.name || "-"}</Text>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Merchant ID</Text>
                        <Tooltip title={voucherData?.merchant?._id}>
                            <Text
                                strong
                                copyable={{ text: voucherData?.merchant?._id }}
                            >
                                {useTruncate(voucherData?.merchant?._id, 3, 3)}
                            </Text>
                        </Tooltip>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Ngày tạo</Text>
                        <Text strong>
                            {voucherData?.createdAt
                                ? dayjs(voucherData?.createdAt).format(
                                      FORMAT_DATE
                                  )
                                : "-"}
                        </Text>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Ngày cập nhật</Text>
                        <Text strong>
                            {voucherData?.updatedAt
                                ? dayjs(voucherData?.updatedAt).format(
                                      FORMAT_DATE
                                  )
                                : "-"}
                        </Text>
                    </Flex>
                </Col>
            </Row>
        </Modal>
    );
};

export default DialogVoucherDetail;
