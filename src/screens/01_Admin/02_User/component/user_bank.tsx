 
// outsource
import { Col, Row } from "antd";
// components
import UserBankFilter from "./component/user_bank_filter";
import UserBankList from "./component/user_bank_list";
// hooks
// function
// constants
// styled

const UserBank = ({userId}:{userId?: string}) => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[0,32]}>
            <Col span={24}>
                <UserBankFilter />
            </Col>    
            <Col span={24}>
                <UserBankList userId={userId} />
            </Col>
        </Row>
    );
};
export default UserBank;
