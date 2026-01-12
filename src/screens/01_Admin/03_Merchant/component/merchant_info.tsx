/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import { Button, Col, Flex, Row, Skeleton, Tooltip, Typography } from "antd";
import dayjs from "dayjs";
// components
import { AccountStatus, Socials } from "@components";
// hooks
import { useMerchant } from "@hooks";
// function
import { useTruncate } from "@utils";
// constants
import { FORMAT_DATE } from "@contants";
import { type MerchantItemType } from "@types";
// eslint-disable-next-line import/no-unresolved
import { ContainerCard } from "@screens/01_Admin/02_User/styled";
// styled

const { Title, Text, Paragraph } = Typography;

const MerchantInfo = ({ merchant, isLoading}: {merchant: MerchantItemType | undefined, isLoading: boolean}) => {
    // -------------------------- VAR ---------------------------
    const { handleDialogStatus } = useMerchant()
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[24, 24]} className='mt-16'>
            <Col xl={8} lg={12} md={12} xs={24}>
                <ContainerCard>
                    <Title level={4} className="m-0">Thông tin Merchant</Title>
                    <Flex vertical gap={21}>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Mã Merchant</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <Tooltip title={merchant?.code}>
                                    <Text strong copyable={ !merchant?.code ? false : {text: merchant?.code}}>{useTruncate(merchant?.code, 3, 3)}</Text>
                                </Tooltip>
                            }
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Tên Merchant</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <Text strong>{merchant?.businessName}</Text>
                            }
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Email</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <Tooltip title={merchant?.email}>
                                    <Text strong copyable={ !merchant?.email ? false : {text: merchant?.email}}>{useTruncate(merchant?.email, 3,3)}</Text>
                                </Tooltip>
                            }
                        </Flex>
                    </Flex>
                </ContainerCard>
            </Col>
            <Col xl={8} lg={12} md={12} xs={24}>
                <ContainerCard>
                    <Title level={4} className="m-0">Thông tin tài khoản</Title>
                    <Flex vertical gap={16}>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Trạng thái</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <AccountStatus status={merchant?.status} />
                            }
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Ngày tạo</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <Text strong>{dayjs(merchant?.createdAt).format(FORMAT_DATE)}</Text>
                            }
                        </Flex>
                        <Button
                            className="w-full"
                            type="primary"
                            size="small"
                            onClick={() => {
                                if( merchant ) {
                                    handleDialogStatus(merchant)
                                }
                            }}
                            disabled={!merchant}
                        >
                            Thay đổi trạng thái
                        </Button>
                    </Flex>
                </ContainerCard>
            </Col>
            <Col xl={8} lg={12} md={12} xs={24}>
                <ContainerCard>
                    <Title level={4} className="m-0">Thông tin thêm</Title>
                    <Flex vertical gap={16}>
                        <Flex justify="space-between" align="center" wrap>
                            <Text type="secondary">Điều khoản giao dịch</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <Tooltip title={merchant?.description}>
                                    <Paragraph ellipsis={{rows: 3}}>{merchant?.description}</Paragraph>
                                </Tooltip>
                            }
                        </Flex>
                        <Flex vertical gap={8} wrap>
                            <Text type="secondary">Phương thức liên lạc</Text>
                            <Socials socials={merchant?.socialLinks} />
                        </Flex>
                    </Flex>
                </ContainerCard>
            </Col>
        </Row>
    );
};
export default MerchantInfo;
