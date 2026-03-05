// outsource
import { Flex, Typography } from "antd";
// components
// hooks
// function
import { formatNumber } from "@utils";
// constants
import { Level1, Level2, Level3, Level4, Level5, Level6 } from "@assets"
// styled
import { ContainerFooter, ContainerImg, ContainerPrice, ContainerHeader } from "./styled";

const { Text } = Typography

const VpoucherImage = ({ price, chainId, value}:{price?: number, chainId: number, value?: string | number}) => {
    // -------------------------- VAR ---------------------------
    const mappingChainCode = {
        [97]: 2,
        [56]: 2,
        [1975]: 1,
    }

    const mappingImageByPrice = [
        {
            minPrice: 50000,
            maxPrice: 500000,
            colorText: "#FFFFFF",
            background: Level1
        },
        {
            minPrice: 500000,
            maxPrice: 2000000,
            colorText: "#FFFFFF",
            background: Level2
        },
        {
            minPrice: 2000000,
            maxPrice: 10000000,
            colorText: "#FFFFFF",
            background: Level3
        },
        {
            minPrice: 10000000,
            maxPrice: 50000000,
            colorText: "#FFFFFF",
            background: Level4
        },
        {
            minPrice: 50000000,
            maxPrice: 300000000,
            colorText: "#FFFFFF",
            background: Level5
        },
        {
            minPrice: 300000000,
            maxPrice: Number.MAX_VALUE,
            colorText: "#FCD587",
            background: Level6
        }
    ]
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const itemByPrice = mappingImageByPrice?.find(( item ) => Number(price) >= item?.minPrice && Number(price) < item?.maxPrice )
    // -------------------------- MAIN --------------------------
    if(!chainId || !value || !itemByPrice) return null
    return (
        <ContainerImg background={itemByPrice?.background}>
            <ContainerHeader colorText={itemByPrice?.colorText}>
                <Flex className="w-full" justify="flex-start" align="center">
                    <Text>EGC{mappingChainCode[chainId]} - {value}</Text>
                </Flex>
            </ContainerHeader>
            <ContainerPrice colorText={itemByPrice?.colorText}>{formatNumber(value, 0, 0)}</ContainerPrice>
            <ContainerFooter colorText={itemByPrice?.colorText}>
                <Flex className="w-full" justify="center" align="center">
                    <Text>e-Giftcard</Text>
                </Flex>
            </ContainerFooter>
        </ContainerImg>
    );
};
export default VpoucherImage;
