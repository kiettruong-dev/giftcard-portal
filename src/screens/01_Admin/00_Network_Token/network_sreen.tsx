// outsource
import { Button, Col, Flex, Layout, Row, Typography } from "antd";
// components
import DialogNetworkAdd from "./dialog/dialog_network_add";
import NetworkList from "./component/network_list";
import DialogNetworkEdit from "./dialog/dialog_network_edit";
import NetworkTokenFilter from "./component/network_token_filter";
import DialogRpcList from "./dialog/dialog_rpc_list";
import DialogRpcEdit from "./dialog/dialog_rpc_edit";
import DialogRpcAdd from "./dialog/dialog_rpc_add";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
// styled

const { Title } = Typography;

const NetworkScreen = () => {
    // -------------------------- VAR ---------------------------
    const { handleChangeDialog } = useNetworkToken()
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
                        Danh sách Network
                    </Title>
                    <Button
                        type='primary'
                        size='small'
                        onClick={() => handleChangeDialog({ type: "NETWORK", action: "ADD"})}
                    >
                        Thêm Network
                    </Button>
                </Flex>
                <Col span={24}>
                    <NetworkTokenFilter placeholder="Nhập tên Network" />
                </Col>
                <Col span={24}>
                    <NetworkList />
                </Col>
            </Row>
            <DialogNetworkAdd />
            <DialogNetworkEdit />
            <DialogRpcList />
            <DialogRpcEdit />
            <DialogRpcAdd />
        </Layout.Content>
    );
};
export default NetworkScreen;
