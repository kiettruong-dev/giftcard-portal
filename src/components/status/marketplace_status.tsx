// outsource
// components
// hooks
// function
// constants
import { MARKETPLACE_STATUS, type MarketplaceStatusType } from "@contants";
// styled
import { ContainerTag } from "./styled";

const MarketplaceStatus = ({
    status,
    variant = "text",
    $width,
}: {
    status: MarketplaceStatusType | undefined;
    variant?: "button" | "text";
    $width?: string;
}) => {
    // -------------------------- VAR ---------------------------
    const mappingStatus = {
        [MARKETPLACE_STATUS.ACTIVE]: {
            color: "#44BC3B",
            background: "#d9f7be",
            text: "Đang hoạt động",
        },
        [MARKETPLACE_STATUS.INACTIVE]: {
            color: "#DA2A2A",
            background: "#DA2A2A1A",
            text: "Không hoạt động",
        },
        [MARKETPLACE_STATUS.SOLD]: {
            color: "#000",
            background: "#bfbfbf",
            text: "Đã bán",
        },
        [MARKETPLACE_STATUS.CANCELLED]: {
            color: "#DA2A2A",
            background: "#DA2A2A1A",
            text: "Đã huỷ",
        },
        [MARKETPLACE_STATUS.PENDING_PAYMENT]: {
            color: "#c2a907",
            background: "#f3f5c0b4",
            text: "Chờ thanh toán",
        },
        [MARKETPLACE_STATUS.PAUSED_BY_MERCHANT]: {
            color: "#c2a907",
            background: "#f3f5c0b4",
            text: "Tạm dừng bởi merchant",
        },
        [MARKETPLACE_STATUS.PAUSED_BY_SYSTEM]: {
            color: "#595959",
            background: "#d9d9d9",
            text: "Tạm dừng bởi hệ thống",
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
            color={renderStatus.color}
            $background={renderStatus.background}
            variant={variant}
            $width={$width}
        >
            {renderStatus.text}
        </ContainerTag>
    );
};
export default MarketplaceStatus;
