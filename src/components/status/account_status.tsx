// outsource
// components
// hooks
// function
// constants
import { ACCOUNT_STATUS, type AccountStatusType } from "@contants";
// styled
import { ContainerTag } from "./styled";

const AccountStatus = ({
    status,
    variant="text",
}: {
    status: AccountStatusType | undefined;
    variant?: "button" | "text";
}) => {
    // -------------------------- VAR ---------------------------
    const mappingStatus = {
        [ACCOUNT_STATUS.ACTIVE]: {
            color: "#44BC3B",
            background: "#d9f7be",
            text: "Đang hoạt động",
        },
        [ACCOUNT_STATUS.INACTIVE]: {
            color: "#DA2A2A",
            background: "#DA2A2A1A",
            text: "Ngừng hoạt động",
        },
        [ACCOUNT_STATUS.PENDING_VERIFICATION]: {
            color: "#c2a907",
            background: "#f3f5c0b4",
            text: "Chờ xác nhận",
        },
        [ACCOUNT_STATUS.APPROVAL]: {
            color: "#44BC3B",
            background: "#d9f7be",
            text: "Đã duyệt",
        },
        [ACCOUNT_STATUS.REJECTED]: {
            color: "#DA2A2A",
            background: "#DA2A2A1A",
            text: "Từ chối",
        },
        [ACCOUNT_STATUS.PENDING]: {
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
        >
            {renderStatus.text}
        </ContainerTag>
    );
};
export default AccountStatus;
