// outsource
import { Breadcrumb, Col, Layout, Row, Tabs, Typography } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { MdOutlineHistory } from "react-icons/md";
import { PiGift } from "react-icons/pi";
import { LiaGiftsSolid } from "react-icons/lia";
import { BsBank } from "react-icons/bs";
// components
import UserInfo from "./component/user_info";
import UserGiftcards from "./component/user_gitftcards";
import UserEvoucher from "./component/user_evoucher";
import UserHistoryStatus from "./component/user_history_status";
import DialogUserStatus from "./dialog/dialog_user_status";
import UserBank from "./component/user_bank";
import UserBankHistoryList from "./component/user_bank_history";
import DialogAuditLog from "../04_System/Audit_Log/dialog/dialgo_audit_log";
import UserBankHistoryStatus from "./component/user_bank_history_status";
// hooks
import { useUser } from "@hooks";
// function
// constants
import { APP_URL } from "@contants";
// styled

const { Link } = Typography;

const UserDetail = () => {
    // -------------------------- VAR ---------------------------
    const navigate = useNavigate();
    const { id } = useParams();
    const { useUserDetail } = useUser();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const { data, isLoading } = useUserDetail(id?.toString() ?? "");
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const items = [
        {
            key: "1",
            label: `eGiftCards đang sở hữu`,
            children: <UserGiftcards />,
            icon: <LiaGiftsSolid size={16} />,
        },
        {
            key: "2",
            label: `eVoucher đang sở hữu`,
            children: <UserEvoucher />,
            icon: <PiGift size={16} />,
        },
        {
            key: "3",
            label: `Lịch sử thay đổi trạng thái`,
            children: <UserHistoryStatus type='USER' />,
            icon: <MdOutlineHistory size={18} />,
        },
        {
            key: "4",
            label: `Danh sách ngân hàng`,
            children: <UserBank />,
            icon: <BsBank size={18} />,
        },
        {
            key: "5",
            label: `Audit Log thông tin ngân hàng`,
            children: <UserBankHistoryList />,
            icon: <MdOutlineHistory size={18} />,
        },
        {
            key: "6",
            label: `Audit Log trạng thái ngân hàng`,
            children: <UserBankHistoryStatus />,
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
                            <Link onClick={() => navigate(APP_URL.USER_LIST)}>
                                Danh sách người dùng
                            </Link>
                        ),
                    },
                    { title: `${data?.firstName} ${data?.lastName}` },
                ]}
            />
            <UserInfo user={data} isLoading={isLoading} />
            <Row className='mt-32 custom-container-page' gutter={[0, 10]}>
                <Col span={24} className='mt-16'>
                    <Tabs
                        defaultActiveKey='1'
                        items={items}
                        className='px-22'
                    />
                </Col>
            </Row>
            <DialogUserStatus />
            <DialogAuditLog />
        </Layout.Content>
    );
};
export default UserDetail;
