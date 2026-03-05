// outsource
import { Col, Flex, Layout, Row, Typography } from "antd";
import VoucherList from "./components/voucher_list";
import VoucherFilter from "./components/voucher_filter";
import DialogVoucherDetail from "./dialog/dialog_voucher_detail";
// components
// hooks
// function
// constants

// styled
const { Title } = Typography;
const VoucherScreen = () => {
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
                        Danh sách Voucher
                    </Title>
                </Flex>
                <Col span={24}>
                    <VoucherFilter />
                </Col>
                <Col span={24}>
                    <VoucherList />
                </Col>
            </Row>
            <DialogVoucherDetail />
        </Layout.Content>
    );
};

export default VoucherScreen;
