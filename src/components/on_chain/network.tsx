// outsource
import { Flex, Image, Tooltip, Typography } from "antd";
import styled from "styled-components";
// components
// hooks
// function
// constants
import { useState } from "react";
// styled

const { Text } = Typography;

const Network = ({ chainName, logoUrl, isNotShowTooltip }: { chainName?: string, logoUrl?: string, isNotShowTooltip?:boolean }) => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    const [isError, setIsError] = useState(false);
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <CsFlex>
            {!isError && (
                <Image
                    width={24}
                    preview={false}
                    alt='token'
                    src={logoUrl}
                    onError={() => setIsError(true)}
                />
            )}
            <Tooltip title={ !isNotShowTooltip ? chainName : false}>
                <Text className='container-text' strong ellipsis>
                    {chainName}
                </Text>
            </Tooltip>
        </CsFlex>
    );
};

export default Network;

const CsFlex = styled(Flex).attrs({
    justify: "start",
    align: "center",
    gap: 8,
})`
    .container-text {
        width: fit-content;
        max-width: calc(100% - 32px);
        overflow: hidden;
        text-align: left;
    }
`;
