// outsource
import dayjs from "dayjs";
import { useMarketplace } from "@hooks";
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

const DialogMarketplaceDetail = () => {
    // -------------------------- VAR ---------------------------
    const { queryDialogDetail, handleDialogDetail } = useMarketplace();
    const { data } = queryDialogDetail;
    const itemData = data?.data;
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={data?.type === "MARKETPLACE"}
            title={
                <Title level={2} className='m-0 text-primary'>
                    Chi Tiết Marketplace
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
                        <Tooltip title={itemData?._id}>
                            <Text strong copyable={{ text: itemData?._id }}>
                                {useTruncate(itemData?._id, 3, 3)}
                            </Text>
                        </Tooltip>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Code</Text>
                        <Tooltip title={itemData?.code}>
                            <Text strong copyable={{ text: itemData?.code }}>
                                {useTruncate(itemData?.code, 3, 3)}
                            </Text>
                        </Tooltip>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Trạng thái</Text>
                        {itemData?.status ? (
                            <VoucherStatus
                                status={itemData?.status}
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
                            {itemData?.price
                                ? `${formatNumber(itemData?.price)} ${itemData?.token?.symbol || ""}`
                                : "-"}
                        </Text>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Giá niêm yết</Text>
                        <Text strong>
                            {itemData?.salePrice
                                ? `${formatNumber(itemData?.salePrice)} ${itemData?.token?.symbol || ""}`
                                : "-"}
                        </Text>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Token</Text>
                        <Flex align='center' gap={6}>
                            {itemData?.token && (
                                <Image
                                    width={24}
                                    preview={false}
                                    alt='token'
                                    src={itemData?.token?.logoUrl}
                                />
                            )}
                            <Text>{itemData?.token?.symbol || "-"}</Text>
                        </Flex>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Chain</Text>
                        <Flex align='center' gap={6}>
                            {itemData?.chain && (
                                <Image
                                    width={24}
                                    preview={false}
                                    alt='chain'
                                    src={itemData?.chain?.logoUrl}
                                />
                            )}
                            <Text>{itemData?.chain?.chainName || "-"}</Text>
                        </Flex>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Merchant</Text>
                        <Text strong>{itemData?.merchant?.name || "-"}</Text>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Merchant ID</Text>
                        <Tooltip title={itemData?.merchant?._id}>
                            <Text
                                strong
                                copyable={{ text: itemData?.merchant?._id }}
                            >
                                {useTruncate(itemData?.merchant?._id, 3, 3)}
                            </Text>
                        </Tooltip>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Người bán</Text>
                        <Text strong>{itemData?.seller?.email || "-"}</Text>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Ngày tạo</Text>
                        <Text strong>
                            {itemData?.createdAt
                                ? dayjs(itemData?.createdAt).format(FORMAT_DATE)
                                : "-"}
                        </Text>
                    </Flex>
                </Col>

                <Col xl={12} lg={12} md={12} xs={24}>
                    <Flex justify='space-between' align='center'>
                        <Text>Ngày cập nhật</Text>
                        <Text strong>
                            {itemData?.updatedAt
                                ? dayjs(itemData?.updatedAt).format(FORMAT_DATE)
                                : "-"}
                        </Text>
                    </Flex>
                </Col>
            </Row>
        </Modal>
    );
};

export default DialogMarketplaceDetail;
