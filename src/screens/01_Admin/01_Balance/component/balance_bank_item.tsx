// outsource
import { Flex, Image, Typography } from "antd";
// components
// hooks
// function
// constants
// styled

const { Text } = Typography

const BalanceBankItem = () => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
       <Flex vertical gap={24}>
            <Flex align="center" gap={12}>
                <Image
                    preview={false}
                    src="https://dnpay.ai/banks/ocb.svg"
                    width={32}
                />
                <Text strong className="fs-18">Ngân hàng TMCP Phương Đông</Text>
            </Flex>
            <Flex align="center" justify="space-between">
                <Text>Số dư:</Text>
                <Text strong>1,000,000VND</Text>
            </Flex>
            <Flex align="center" justify="space-between">
                <Text>Số dư khả dụng:</Text>
                <Text strong>1,000,000VND</Text>
            </Flex>
            <Flex align="center" justify="space-between">
                <Text>Số tài khoản:</Text>
                <Text strong copyable>164805</Text>
            </Flex>
            <Flex align="center" justify="space-between">
                <Text>Tên tài khoản:</Text>
                <Text strong copyable>CTY CP CN GIAI PHAP QUA TANG DOANH NGHIEP</Text>
            </Flex>
       </Flex>
    );
};
export default BalanceBankItem;
