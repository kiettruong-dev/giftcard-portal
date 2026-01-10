// outsource
import { IoInformationCircleOutline } from "react-icons/io5";
// components
// hooks
// function
// constants
import { ACCOUNT_METHOD, type AccountMethodType } from "@contants";
// styled
import { ContainerTag } from "./styled";
import { Flex, Tooltip } from "antd";

const AccountMethod = ({
    method,
}: {
    method: AccountMethodType | undefined;
}) => {
    // -------------------------- VAR ---------------------------
    const mappingMethod = {
        [ACCOUNT_METHOD.MANUAL]: {
            text: "Thủ công",
            description:"Tài khoản đăng ký bằng Email và Mật khẩu"
        },
        [ACCOUNT_METHOD.GOOGLE]: {
            text: "Google",
            description: "Tài khoản đăng nhập với Google"
        },
    };
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const renderMethoed = method ? mappingMethod[method] : null;
    // -------------------------- MAIN --------------------------
    if (!renderMethoed) return null;
    return (
        <ContainerTag
            color="#000"
            variant="text"
        >
            <Flex align="center" gap={3}>
                <span>{renderMethoed.text}</span>
                <Tooltip title={renderMethoed?.description}>
                    <IoInformationCircleOutline size={18} />
                </Tooltip>
            </Flex>
        </ContainerTag>
    );
};
export default AccountMethod;
