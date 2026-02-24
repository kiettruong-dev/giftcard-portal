// outsource
import { Col, Layout, Row, Typography } from "antd";
// components
import AuditLogFilter from "./component/audit_log_filter";
import AuditLogList from "./component/audit_log_list";
import DialogAuditLog from "./dialog/dialgo_audit_log";
// hooks
// function
// constants
// styled

const { Title } = Typography;

const AuditLogScreen = () => {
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
                    Audit Log
                </Title>
                <Col span={24}>
                    <AuditLogFilter />
                </Col>
                <Col span={24}>
                    <AuditLogList />
                </Col>
            </Row>
            <DialogAuditLog />
        </Layout.Content>
    );
};
export default AuditLogScreen;
