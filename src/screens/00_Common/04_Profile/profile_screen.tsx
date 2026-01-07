// outsource
import { Col, Divider, Flex, Layout, Row, Typography } from "antd";
import dayjs from "dayjs";
// components
// hooks
import { useAuth } from "@hooks";
// function
// constants
import { FORMAT_DATE } from "@contants";
import { AccountStatus } from "@components";
// styled

const { Title, Text } = Typography;

const ProfileScreen = () => {
    // -------------------------- VAR ---------------------------
    const { useProfile } = useAuth();
    const { data: user } = useProfile();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Layout.Content>
            <Row className='mt-16 custom-container-page' gutter={[0, 10]}>
                <Title level={1} className='p-22 m-0'>
                    Thông tin cá nhân
                </Title>
                <Col span={24} className="px-22">
                    <Row gutter={[0, 0]}>
                        <Col span={24}>
                            <Title level={3} className='m-0'>
                                Thông tin cơ bản
                            </Title>
                            <Flex vertical className='mt-16' gap={24}>
                                <Flex align='top' wrap>
                                    <Text type='secondary' className='w-180'>
                                        Họ và Tên
                                    </Text>
                                    <Text>{user?.fullName}</Text>
                                </Flex>
                                <Flex align='top' wrap>
                                    <Text type='secondary' className='w-180'>
                                        Trạng thái
                                    </Text>
                                    <AccountStatus status={user?.status} />
                                </Flex>
                                <Flex align='top' wrap>
                                    <Text type='secondary' className='w-180'>
                                        Vai trò
                                    </Text>
                                    <Text>{user?.role}</Text>
                                </Flex>
                            </Flex>
                        </Col>
                        <Divider />
                        <Col span={24}>
                            <Title level={3} className='m-0'>
                                Thông tin liên lạc
                            </Title>
                            <Flex vertical className='mt-16' gap={24}>
                                <Flex align='top' wrap>
                                    <Text type='secondary' className='w-180'>
                                        Email
                                    </Text>
                                    <Text>{user?.email}</Text>
                                </Flex>
                                <Flex align='top' wrap>
                                    <Text type='secondary' className='w-180'>
                                        Username
                                    </Text>
                                    <Text>{user?.username}</Text>
                                </Flex>
                                <Flex align='top' wrap>
                                    <Text type='secondary' className='w-180'>
                                        Ngày tạo
                                    </Text>
                                    <Text>{user?.createdAt ? dayjs(user?.createdAt).format(FORMAT_DATE) : null}</Text>
                                </Flex>
                            </Flex>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </Layout.Content>
    );
};
export default ProfileScreen;
