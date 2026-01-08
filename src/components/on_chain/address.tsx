// outsource
import { Typography } from "antd";
import { type FC } from "react";
// components
// hooks
// function
import { useTruncate } from "@utils";
// constants
// styled

const { Link } = Typography;

interface AddressProps {
    address?: string | undefined;
    explorerUrl?: string | undefined;
    type?: "tx" | "address" | "token";
    startCharacters?: number;
    endCharacters?: number;
    isStrong?: boolean;
    block?: number | string
}
const Address: FC<AddressProps> = (props) => {
    // -------------------------- VAR ---------------------------
    const { address, explorerUrl, type, startCharacters, endCharacters, isStrong, block } = props;
    const renderAddress = useTruncate(address as string, startCharacters, endCharacters);
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const renderExplorer = block ? `${explorerUrl}/block/${block}` : `${explorerUrl}/${type}/${address}`;
    // -------------------------- MAIN --------------------------
    return (
        <Link
            strong={isStrong}
            copyable={{ text: address }}
            href={renderExplorer}
            target='_blank'
        >
            { block ? block : renderAddress}
        </Link>
    );
};

export default Address;
