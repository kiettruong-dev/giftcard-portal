// outsource
import { Col, Layout, Row, Typography } from "antd";
// components
import UserFilter from "./component/user_filter";
import UserList from "./component/user_list";
// hooks
// function
// constants
// styled

const { Title } = Typography;

const UserScreen = () => {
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
                    Danh sách người dùng
                </Title>
                <Col span={24}>
                    <UserFilter/>
                </Col>
                <Col span={24}>
                    <UserList />
                </Col>
            </Row>
        </Layout.Content>
    );
};
export default UserScreen;
