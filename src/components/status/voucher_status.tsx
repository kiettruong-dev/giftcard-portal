// outsource
// components
// hooks
// function
// constants
import { VOUCHER_STATUS, type VoucherStatusType } from "@contants";
// styled
import { ContainerTag } from "./styled";

const VoucherStatus = ({
    status,
    variant = "text",
    $width,
}: {
    status: VoucherStatusType | undefined;
    variant?: "button" | "text";
    $width?: string;
}) => {
    // -------------------------- VAR ---------------------------
    const mappingStatus = {
        [VOUCHER_STATUS.CREATED]: {
            color: "#44BC3B",
            background: "#d9f7be",
            text: "Khả dụng",
        },
        [VOUCHER_STATUS.PENDING]: {
            color: "#c2a907",
            background: "#f3f5c0b4",
            text: "Chờ kích hoạt",
        },
        [VOUCHER_STATUS.EXPIRED]: {
            color: "#DA2A2A",
            background: "#DA2A2A1A",
            text: "Hết hạn",
        },
        [VOUCHER_STATUS.PENDING_TRANSFER]: {
            color: "#c2a907",
            background: "#f3f5c0b4",
            text: "Chờ chuyển nhượng",
        },
        [VOUCHER_STATUS.TRANSFERRED]: {
            color: "white",
            background: "#1d39c4",
            text: "Đã chuyển nhượng",
        },
        [VOUCHER_STATUS.LISTED]: {
            color: "#44BC3B",
            background: "#d9f7be",
            text: "Đang niêm yết",
        },
        [VOUCHER_STATUS.REDEEMED_TOKEN]: {
            color: "#000",
            background: "#bfbfbf",
            text: "Đã đổi token",
        },
        [VOUCHER_STATUS.REDEEMED_URBOX]: {
            color: "#000",
            background: "#bfbfbf",
            text: "Đã đổi voucher",
        },
        [VOUCHER_STATUS.CASHED_OUT]: {
            color: "#000",
            background: "#bfbfbf",
            text: "Đã quy đổi",
        },
        [VOUCHER_STATUS.SOLD]: {
            color: "#000",
            background: "#bfbfbf",
            text: "Đã chuyển",
        },
        [VOUCHER_STATUS.ACTIVE]: {
            color: "#44BC3B",
            background: "#d9f7be",
            text: "Đang niêm yết",
        },
        [VOUCHER_STATUS.PENDING_PAYMENT]: {
            color: "#c2a907",
            background: "#f3f5c0b4",
            text: "Chờ xác nhận",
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
export default VoucherStatus;
