// outsource
import { Player } from "@lottiefiles/react-lottie-player";
import { Button, Col, Flex, Grid, Row, Typography } from "antd";
import { useTranslation } from "react-i18next";
import { LiaHomeSolid } from "react-icons/lia";
import { MdLogout } from "react-icons/md";
import { useNavigate } from "react-router-dom";
// components
// hooks
import { useAuth } from "@hooks";
// function
import { useGetToken } from "@utils";
// constants
import { items } from "@contants";
// styled
import { ContainerPage } from "./styled";

const { Title, Text } = Typography
const { useBreakpoint } = Grid

const NotFoundScreen = () => {
    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const { t } = useTranslation()
    const screens = useBreakpoint()
    const { mutationLogout } = useAuth()
    const { type } = useGetToken()
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClick = () => {
        mutationLogout.mutate()
    }
    const handleBackToHome = () =>  {
        const findMenu = items(t).find((menu) => {
            return menu.role.some((r) => JSON.parse(JSON.stringify(type))?.includes(r));
        });
        const url = findMenu?.children
            ? findMenu?.children[0]?.url
            : findMenu?.url;
        navigate(url ?? "/");
    }
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <ContainerPage>
            <Col xl={18} lg={22} md={22} xs={22}>
                <Row gutter={[0,24]}>
                    <Col
                        xl={12}
                        lg={12}
                        md={24}
                        xs={24}
                    >
                        <Flex vertical gap={32} flex="wrap">
                            <Title level={2}>Ooops...</Title>
                            <Title level={ screens.xs ? 2 : 1}>{t("Page not found")}</Title>
                            <Text type="secondary">{t("The page you are looking for does not exist or has been moved.")}</Text>
                            <Button
                                shape="round"
                                size="large"
                                className="w-180 mt-24"
                                onClick={handleBackToHome}
                                icon={<LiaHomeSolid size={18} />}
                            >
                               {t("Go Home")}
                            </Button>
                            <Button
                                shape="round"
                                size="large"
                                className="w-180 mt-24"
                                onClick={handleClick}
                                icon={<MdLogout size={18} style={{ transform: "rotateY(180deg)" }} />}
                            >
                               {t("Đăng xuất")}
                            </Button>
                        </Flex>
                    </Col>
                    <Col
                        xl={12}
                        lg={12}
                        md={24}
                        xs={24}
                    >
                        <Flex vertical justify='center' align='center' gap={32}>
                            <Player
                                autoplay
                                loop
                                src='/not_found.json'
                                style={{ height: "auto", width: "100%" }}
                            />
                        </Flex>
                    </Col>
                </Row>
            </Col>
        </ContainerPage>
    );
};

export default NotFoundScreen;
