// outsource
import { Button, Col, Flex, Layout, Row, Typography } from "antd";
// components
import DialogTokenAdd from "./dialog/dialog_token_add";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
// styled

const { Title } = Typography;

const TokenScreen = () => {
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
                        Danh sách Token
                    </Title>
                    <Button
                        type='primary'
                        size='small'
                        onClick={() => handleChangeDialogAdd("TOKEN")}
                    >
                        Thêm Token
                    </Button>
                </Flex>
                <Col span={24}>
                    1
                </Col>
            </Row>
            <DialogTokenAdd />
        </Layout.Content>
    );
};
export default TokenScreen;
