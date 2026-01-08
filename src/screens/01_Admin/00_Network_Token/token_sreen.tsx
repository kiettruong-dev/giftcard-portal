// outsource
import { Button, Col, Flex, Layout, Row, Typography } from "antd";
// components
import DialogTokenAdd from "./dialog/dialog_token_add";
import TokenList from "./component/token_list";
import DialogTokenEdit from "./dialog/dialog_token_edit";
// hooks
import { useNetworkToken } from "@hooks";
import NetworkTokenFilter from "./component/network_token_filter";
// function
// constants
// styled

const { Title } = Typography;

const TokenScreen = () => {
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
                        Danh sách Token
                    </Title>
                    <Button
                        type='primary'
                        size='small'
                        onClick={() => handleChangeDialog({ type: "TOKEN", action: "ADD"})}
                    >
                        Thêm Token
                    </Button>
                </Flex>
                <Col span={24}>
                    <NetworkTokenFilter 
                        placeholder="Nhập tên, symbol"
                        isShowNetwork
                        isShowTokenType
                    />
                </Col>
                <Col span={24}>
                    <TokenList />
                </Col>
            </Row>
            <DialogTokenAdd />
            <DialogTokenEdit />
        </Layout.Content>
    );
};
export default TokenScreen;
