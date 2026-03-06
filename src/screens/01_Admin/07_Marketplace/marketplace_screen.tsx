// outsource
import { Col, Flex, Layout, Row, Typography } from "antd";
import MarketplaceList from "./components/marketplace_list";
import MarketplaceFilter from "./components/marketplace_filter";
import DialogMarketplaceDetail from "./dialog/dialog_marketplace_detail";
// components
// hooks
// function
// constants

// styled
const { Title } = Typography;
const MarketplaceScreen = () => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Layout.Content>
            <Row className='custom-container-page' gutter={[0, 12]}>
                <Flex
                    justify='space-between'
                    align='center'
                    wrap
                    className='w-full p-22'
                >
                    <Title level={3} className='m-0'>
                        Danh sách Marketplace
                    </Title>
                </Flex>
                <Col span={24}>
                    <MarketplaceFilter />
                </Col>
                <Col span={24}>
                    <MarketplaceList />
                </Col>
            </Row>
            <DialogMarketplaceDetail />
        </Layout.Content>
    );
};

export default MarketplaceScreen;
