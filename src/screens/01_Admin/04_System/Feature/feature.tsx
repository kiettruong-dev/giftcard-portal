// outsource
// components
// hooks
// function
// constants

import { Col, Flex, Layout, Row } from "antd";
import Title from "antd/es/typography/Title";
import FeatureList from "./components/feature_list";
import DialogConfirmStatus from "./dialog/dialog_confirm_status";
import FeatureFilter from "./components/feature_filter";

// styled
const Feature = () => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Layout.Content>
            <Row className='custom-container-page' gutter={[0, 10]}>
                <Flex
                    justify='space-between'
                    align='center'
                    wrap
                    gap={16}
                    className='w-full p-22'
                >
                    <Title level={3} className='m-0'>
                        Danh sách tính năng
                    </Title>
                </Flex>
                <Col span={24}>
                    <FeatureFilter />
                </Col>
                <Col span={24}>
                    <FeatureList />
                </Col>
            </Row>
            <DialogConfirmStatus />
        </Layout.Content>
    );
};

export default Feature;
