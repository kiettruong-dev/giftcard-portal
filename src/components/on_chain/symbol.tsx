// outsource
import { Flex, Image, Tooltip, Typography } from "antd";
import styled from "styled-components";
// components
// hooks
// function
// constants
import { type TokenItemType } from "@types";
import { useState } from "react";
// styled

const { Text } = Typography;

const Symbol = ({ token }: { token?: TokenItemType }) => {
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
                    src={token?.logoUrl}
                    onError={() => setIsError(true)}
                />
            )}
            <Tooltip title={token?.symbol}>
                <Text className='container-text' strong ellipsis>
                    {token?.symbol}
                </Text>
            </Tooltip>
        </CsFlex>
    );
};

export default Symbol;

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
