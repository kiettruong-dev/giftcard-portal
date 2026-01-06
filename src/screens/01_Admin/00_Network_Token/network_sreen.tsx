// outsource
import { Button, Col, Flex, Layout, Row, Typography } from "antd";
// components
import DialogNetworkAdd from "./dialog/dialog_network_add";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
// styled

const { Title } = Typography;

const NetworkScreen = () => {
    // -------------------------- VAR ---------------------------
    const { handleChangeDialogAdd } = useNetworkToken()
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Layout.Content>
            <Row className='mt-16 custom-container-page' gutter={[0, 10]}>
                <Flex
                    justify='space-between'
                    align='center'
                    wrap
                    gap={16}
                    className='w-full p-22'
                >
                    <Title level={3} className='m-0'>
                        Danh sách Network
                    </Title>
                    <Button
                        type='primary'
                        size='small'
                        onClick={() => handleChangeDialogAdd("NETWORK")}
                    >
                        Thêm Network
                    </Button>
                </Flex>
                <Col span={24}>
                    1
                </Col>
            </Row>
            <DialogNetworkAdd />
        </Layout.Content>
    );
};
export default NetworkScreen;
