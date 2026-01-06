// outsource
import { Col, Image, Row } from "antd";
// components
import LoginForm from "./component/logign_form";
// hooks
// function
// constants
import { Logo } from "@assets";
// styled
import { ContainerForm, ContainerPage } from "./styled";

const LoginScreen = () => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <ContainerPage>
            <Row className='w-full h-full' justify='center' align='middle'>
                <Row justify='center' align='middle' className='w-full h-full'>
                    <Col xxl={7} xl={10} lg={11} md={16} xs={22}>
                        <ContainerForm>
                            <Image
                                src={Logo}
                                alt='logo'
                                width={220}
                                preview={false}
                            />
                            <LoginForm />
                        </ContainerForm>
                    </Col>
                </Row>
            </Row>
        </ContainerPage>
    );
};

export default LoginScreen;
