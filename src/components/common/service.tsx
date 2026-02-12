// outsource
// components
// hooks
// function
// constants
import { SERVICE, type ServiceType } from "@contants";
// styled
import { ContainerTag } from "../status/styled";

const Service = ({
    status,
    variant = "text",
    useColor = true,
}: {
    status: ServiceType | undefined;
    variant?: "button" | "text";
    useColor?: boolean;
}) => {
    // -------------------------- VAR ---------------------------
    const mappingStatus = {
        [SERVICE.CREATE_VOUCHER]: {
            color: "#389E0D",
            background: "#F6FFED",
            text: "Tạo voucher",
        },

        [SERVICE.BUY_VOUCHER]: {
            color: "#1677FF",
            background: "#E6F4FF",
            text: "Mua voucher",
        },

        [SERVICE.REDEEM_VOUCHER_TO_TOKEN]: {
            color: "#D46B08",
            background: "#FFF7E6",
            text: "Đổi sang token",
        },

        [SERVICE.REDEEM_VOUCHER_TO_FIAT]: {
            color: "#D48806",
            background: "#FFFBE6",
            text: "Đổi sang tiền",
        },

        [SERVICE.TRANSFER_VOUCHER]: {
            color: "#722ED1",
            background: "#F9F0FF",
            text: "Chuyển voucher",
        },

        [SERVICE.REDEEM_VOUCHER_TO_URBOX]: {
            color: "#C41D7F",
            background: "#FFF0F6",
            text: "Đổi sang UrBox",
        },
    };

    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const renderStatus = status ? mappingStatus[status] : null;
    // -------------------------- MAIN --------------------------
    if (!renderStatus) return null;
    return (
        <ContainerTag
            color={useColor ? renderStatus.color : "black"}
            $background={renderStatus.background}
            variant={variant}
            weight={useColor ? 600 : ""}
        >
            {renderStatus.text}
        </ContainerTag>
    );
};
export default Service;
