// outsource
// components
// hooks
// function
// constants
import { KYC_STATUS, type KycStatusType } from "@contants";
// styled
import { ContainerTag } from "./styled";

const KycStatus = ({kyc}:{kyc: KycStatusType | undefined}) => {
    // -------------------------- VAR ---------------------------
    const mappingStatus = {
        [KYC_STATUS.VERIFIED]: {
            color: "#44BC3B",
            background: "#d9f7be",
            text: "Đã xác thực",
        },
        [KYC_STATUS.REJECTED]: {
            color: "#DA2A2A",
            background: "#DA2A2A1A",
            text: "Từ chối",
        },
        [KYC_STATUS.PENDING]: {
            color: "#c2a907",
            background: "#f3f5c0b4",
            text: "Chờ xác thực",
        },
        [KYC_STATUS.NOT_SUBMITTED]: {
            color: "#8C8C8C",
            background: "#F5F5F5",
            text: "Chưa xác thực",
        },
    };
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const renderStatus = kyc ? mappingStatus[kyc] : null;
    // -------------------------- MAIN --------------------------
    if (!renderStatus) return null;
    return (
        <ContainerTag
            color={renderStatus.color}
            $background={renderStatus.background}
            variant='button'
        >
            {renderStatus.text}
        </ContainerTag>
    );
};
export default KycStatus;
