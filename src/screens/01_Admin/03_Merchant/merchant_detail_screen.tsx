// outsource
import { Breadcrumb, Col, Layout, Row, Tabs, Typography } from "antd";
import { LiaGiftsSolid } from "react-icons/lia";
import { MdOutlineHistory } from "react-icons/md";
import { PiGift } from "react-icons/pi";
import { useNavigate, useParams } from "react-router-dom";
// components
import MerchantInfo from "./component/merchant_info";
import DialogMerchantStatus from "./dialog/dialog_merchant_status";
// function
// constants
import { APP_URL } from "@contants";
import { useMerchant } from "@hooks";
// styled

const { Link } = Typography;

const MerchantDetailScreen = () => {
    // -------------------------- VAR ---------------------------
    const navigate = useNavigate();
    const { id } = useParams()
    const { useMerchantDetail } = useMerchant()
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const { data, isLoading } = useMerchantDetail(id?.toString() ?? "")
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const items = [
        {
            key: "1",
            label: `Lịch sử đăng ký Merchant`,
            children: <div>1</div>,
            icon: <LiaGiftsSolid size={16} />,
        },
        {
            key: "2",
            label: `Danh sách ngân hàng`,
            children: <div>2</div>,
            icon: <PiGift size={16} />,
        },
        {
            key: "3",
            label: `Lịch sử thay đổi trạng thái`,
            children: <div>3</div>,
            icon: <MdOutlineHistory size={18} />,
        },
        {
            key: "4",
            label: `Lịch sử thay đổi ngân hàng`,
            children: <div>4</div>,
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
                            <Link onClick={() => navigate(APP_URL.MERCHANT_LIST)}>
                                Danh sách Merchant
                            </Link>
                        ),
                    },
                    { title: data && !isLoading ? `${data?.businessName}` : null },
                ]}
            />
            <MerchantInfo merchant={data} isLoading={isLoading} />
            <Row className='mt-32 custom-container-page' gutter={[0, 10]}>
                <Col span={24} className="mt-16">
                    <Tabs
                        defaultActiveKey='1'
                        items={items}
                        className='px-22'
                    />
                </Col>
            </Row>
            <DialogMerchantStatus />
        </Layout.Content>
    );
};
export default MerchantDetailScreen;
