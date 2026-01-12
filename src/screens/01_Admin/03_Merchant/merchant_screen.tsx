// outsource
import { Col, Layout, Row, Typography } from "antd";
import MerchantFilter from "./component/merchant_filter";
import MerchantList from "./component/merchant_list";
// components
// hooks
// function
// constants
// styled

const { Title } = Typography;

const MerchantScreen = () => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Layout.Content>
            <Row className='custom-container-page' gutter={[0, 10]}>
                <Title level={3} className='m-0 p-22'>
                    Danh sách Merchant
                </Title>
                <Col span={24}>
                    <MerchantFilter />
                </Col>
                <Col span={24}>
                    <MerchantList />
                </Col>
            </Row>
        </Layout.Content>
    );
};
export default MerchantScreen;
