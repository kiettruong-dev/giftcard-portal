// outsource
// components
// hooks
// function
// constants
import { ACTION_TYPE, type ActionType } from "@contants";
// styled
import { ContainerTag } from "./styled";

const Action = ({action}:{action: ActionType | undefined}) => {
    // -------------------------- VAR ---------------------------
    const mappingAction = {
        [ACTION_TYPE.CREATE]: {
            color: "#44BC3B",
            background: "#d9f7be",
            text: "TẠO MỚI",
        },
        [ACTION_TYPE.DELETE]: {
            color: "#DA2A2A",
            background: "#DA2A2A1A",
            text: "XOÁ",
        },
        [ACTION_TYPE.UPDATE]: {
            color: "#8C8C8C",
            background: "#F5F5F5",
            text: "CẬP NHẬT",
        },
    };
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const renderAction = action ? mappingAction[action] : null;
    // -------------------------- MAIN --------------------------
    if (!renderAction) return null;
    return (
        <ContainerTag
            color={renderAction.color}
            $background={renderAction.background}
            variant='button'
        >
            {renderAction.text}
        </ContainerTag>
    );
};
export default Action;
