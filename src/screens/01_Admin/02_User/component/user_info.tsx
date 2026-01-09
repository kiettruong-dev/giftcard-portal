// outsource
import { Button, Col, Flex, Row, Typography } from "antd";
// components
import { AccountStatus } from "@components";
// hooks
// function
// constants
// styled
import { ContainerCard } from "../styled";
import dayjs from "dayjs";
import { FORMAT_DATE } from "@contants";

const { Title, Text } = Typography;

const UserInfo = () => {
    // -------------------------- VAR ---------------------------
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
                            <Text strong>#123</Text>
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Tên người dùng</Text>
                            <Text strong>Nguyễn Văn A</Text>
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Email</Text>
                            <Text copyable>avannguyen@gmail.com</Text>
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
                            <AccountStatus status="ACTIVE" />
                        </Flex>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Ngày tạo</Text>
                            <Text strong>{dayjs().format(FORMAT_DATE)}</Text>
                        </Flex>
                        <Button
                            className="w-full"
                            type="primary"
                            size="small"
                        >
                            Thay đổi trạng thái
                        </Button>
                    </Flex>
                </ContainerCard>
            </Col>
            <Col xl={8} lg={12} md={12} xs={24}>
                <ContainerCard>
                    <Title level={4} className="m-0">Thông tin KYC</Title>
                    <Flex vertical gap={16}>
                        <Flex justify="space-between" align="center" wrap>
                            <Text>Trạng thái KYC</Text>
                            
                        </Flex>
                    </Flex>
                </ContainerCard>
            </Col>
        </Row>
    );
};
export default UserInfo;
