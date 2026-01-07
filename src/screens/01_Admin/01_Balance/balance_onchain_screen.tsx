// outsource
import { Card, Col, Layout, Row, Tabs, Typography } from "antd";
// components
import BalanceOnChainTokenList from "./component/balance_onchain_token_list";
import BalanceOnChainGasList from "./component/balance_onchain_gas_list"
// hooks
// function
// constants
// styled

const { Text, Title } = Typography

const BalanceOnChainScreen = () => {
    // -------------------------- VAR ---------------------------
    const address = "0x6bE3E7e5EF8C0610d62Dd70D53e912Dc89e32E85"
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const items = [
        {
            key: "1",
            label: `Số dư Token`,
            children: <BalanceOnChainTokenList />,
        },
        {
            key: "2",
            label: `Số dư phí Gas`,
            children: <BalanceOnChainGasList />,
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Layout.Content>
            <Row className='custom-container-page' gutter={[0, 10]}>
                <Col xl={12} lg={12} md={12} xs={24} className="p-22">
                    <Card title={<Title level={3} className="m-0">Địa chỉ ví Master</Title>} >
                        <Text copyable={{text: address}}>{address}</Text>
                    </Card>
                </Col>
                <Col span={24}>
                    <Tabs
                        defaultActiveKey='1'
                        items={items}
                        className='px-22'
                    />
                </Col>
            </Row>
        </Layout.Content>
    );
};
export default BalanceOnChainScreen;
