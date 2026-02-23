// outsource
import { Breadcrumb, Col, Layout, Row, Tabs, Typography } from "antd";
import { BsBank } from "react-icons/bs";
import { MdOutlineHistory, MdManageHistory } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
// components
import MerchantInfo from "./component/merchant_info";
import DialogMerchantStatus from "./dialog/dialog_merchant_status";
import UserBank from "../02_User/component/user_bank";
import UserBankHistoryList from "../02_User/component/user_bank_history";
import DialogAuditLog from "../04_System/Audit_Log/dialog/dialgo_audit_log";
import UserHistoryStatus from "../02_User/component/user_history_status";
import UserBankHistoryStatus from "../02_User/component/user_bank_history_status";
// hooks
import { useMerchant } from "@hooks";
// function
// constants
import { APP_URL } from "@contants";
// styled

const { Link } = Typography;

const MerchantDetailScreen = () => {
    // -------------------------- VAR ---------------------------
    const navigate = useNavigate();
    const { id } = useParams();
    const { useMerchantDetail } = useMerchant();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const { data, isLoading } = useMerchantDetail(id?.toString() ?? "");
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const items = [
        {
            key: "1",
            label: `Lịch sử thay đổi trạng thái`,
            children: <UserHistoryStatus type='MERCHANT' />,
            icon: <MdManageHistory size={18} />,
        },
        {
            key: "2",
            label: `Danh sách ngân hàng`,
            children: <UserBank userId={data?.userId} />,
            icon: <BsBank size={16} />,
        },
        {
            key: "3",
            label: `Audit Log thông tin ngân hàng`,
            children: <UserBankHistoryList userId={data?.userId} />,
            icon: <MdOutlineHistory size={18} />,
        },
        {
            key: "4",
            label: `Audit Log trạng thái ngân hàng`,
            children: <UserBankHistoryStatus userId={data?.userId} />,
            icon: <MdOutlineHistory size={18} />,
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Layout.Content>
            <Breadcrumb
                items={[
                    {
                        title: (
                            <Link
                                onClick={() => navigate(APP_URL.MERCHANT_LIST)}
                            >
                                Danh sách Merchant
                            </Link>
                        ),
                    },
                    {
                        title:
                            data && !isLoading ? `${data?.businessName}` : null,
                    },
                ]}
            />
            <MerchantInfo merchant={data} isLoading={isLoading} />
            <Row className='mt-32 custom-container-page' gutter={[0, 10]}>
                <Col span={24} className='mt-16'>
                    <Tabs
                        defaultActiveKey='1'
                        items={items}
                        className='px-22'
                    />
                </Col>
            </Row>
            <DialogMerchantStatus />
            <DialogAuditLog />
        </Layout.Content>
    );
};
export default MerchantDetailScreen;
