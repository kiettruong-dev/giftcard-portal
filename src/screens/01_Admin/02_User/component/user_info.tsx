/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import { Button, Col, Flex, Row, Skeleton, Tooltip, Typography } from "antd";
import dayjs from "dayjs";
// components
import { AccountMethod, AccountStatus, KycStatus } from "@components";
// hooks
import { useUser } from "@hooks";
// function
import { useTruncate } from "@utils";
// constants
import { FORMAT_DATE } from "@contants";
import { type UserItemType } from "@types";
// styled
import { ContainerCard } from "../styled";

const { Title, Text } = Typography;

const UserInfo = ({ user, isLoading}: {user: UserItemType | undefined, isLoading: boolean}) => {
    // -------------------------- VAR ---------------------------
    const { handleDialogStatus } = useUser()
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[24, 24]} className='mt-16'>
            <Col xl={8} lg={12} md={12} xs={24}>
                <ContainerCard>
                    <Title level={4} className="m-0">Thông tin người dùng</Title>
                    <Flex vertical gap={21}>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Mã người dùng</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <Tooltip title={user?.code}>
                                    <Text strong copyable={ !user?.code ? false : {text: user?.code}}>{useTruncate(user?.code, 3, 3)}</Text>
                                </Tooltip>
                            }
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Tên người dùng</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <Text strong>{user?.firstName}{" "}{user?.lastName}</Text>
                            }
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Email</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <Tooltip title={user?.email}>
                                    <Text strong copyable={ !user?.email ? false : {text: user?.email}}>{useTruncate(user?.email, 3,3)}</Text>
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
                                <AccountStatus status={user?.status} />
                            }
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Ngày tạo</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <Text strong>{dayjs(user?.createdAt).format(FORMAT_DATE)}</Text>
                            }
                        </Flex>
                        <Button
                            className="w-full"
                            type="primary"
                            size="small"
                            onClick={() => {
                                if( user ) {
                                    handleDialogStatus(user)
                                }
                            }}
                            disabled={!user}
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
                            <Text>Trạng thái KYC</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <KycStatus kyc={user?.kycStatus} />
                            }
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Loại tài khoản</Text>
                            { isLoading ?
                                <Skeleton.Button style={{height: "22px"}} />
                            :
                                <AccountMethod method={user?.method} />
                            }
                        </Flex>
                    </Flex>
                </ContainerCard>
            </Col>
        </Row>
    );
};
export default UserInfo;
