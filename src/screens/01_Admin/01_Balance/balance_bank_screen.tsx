// outsource
import { Col, Layout, Row, Typography } from "antd";
// components
import BalanceBankItem from "./component/balance_bank_item";
// hooks
// function
// constants
// styled
import { ContainerCard } from "./styled";

const { Title } = Typography

const BalanceBankScreen = () => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Layout.Content>
            <Row gutter={[32,32]} justify="space-between">
                <Col xl={12} lg={12} md={12} xs={24}>
                    <ContainerCard>
                        <Title level={3} className="m-0">Tài Khoản Chi Hộ</Title>
                        <BalanceBankItem />
                    </ContainerCard>
                </Col>
                <Col xl={12} lg={12} md={12} xs={24}>
                    <ContainerCard>
                        <Title level={3} className="m-0">Tài Khoản Thu Hộ</Title>
                        <BalanceBankItem />
                    </ContainerCard>
                </Col>
            </Row>
        </Layout.Content>
    );
};
export default BalanceBankScreen;
