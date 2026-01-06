// outsource
import { Player } from "@lottiefiles/react-lottie-player";
import { Button, Col, Flex, Row, Typography, Grid } from "antd";
import { useNavigate } from "react-router-dom";
import { LiaHomeSolid } from "react-icons/lia";
import { useTranslation } from "react-i18next";
// components
// hooks
// function
// constants
import { APP_URL } from "@contants";
// styled
import { ContainerPage } from "./styled";

const { Title, Text } = Typography
const { useBreakpoint } = Grid

const ErrorScreen = () => {
    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const { t } = useTranslation()
    const screens = useBreakpoint()
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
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
                            <Title level={ screens.xs ? 2 : 1}>{t("Page error")}</Title>
                            <Text type="secondary">{t("The page you are looking for does not exist or has been moved.")}</Text>
                            <Button
                                shape="round"
                                size="large"
                                className="w-180 mt-24"
                                onClick={() => navigate(APP_URL.HOME)}
                                icon={<LiaHomeSolid size={18} />}
                            >
                               {t("Go Home")}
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
                                src='/error.json'
                                style={{ height: "auto", width: "100%" }}
                            />
                        </Flex>
                    </Col>
                </Row>
            </Col>
        </ContainerPage>
    );
};

export default ErrorScreen;
