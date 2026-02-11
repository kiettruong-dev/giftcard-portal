// outsource
// components
// hooks
// function
// constants

import { Service } from "@components";
import { type ServiceType } from "@contants";
import { useFee } from "@hooks";
import { formatNumber } from "@utils";
import { Button, Col, Divider, Flex, Row, Switch } from "antd";
import Text from "antd/es/typography/Text";
import { type DetailFeeType } from "src/types/fee/fee.type";

// styled
const FeeDetail = ({
    data,
    setIsEdit,
}: {
    data: DetailFeeType | undefined;
    setIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
    // -------------------------- VAR ---------------------------
    const { handleChangeDialog } = useFee();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32, 0]}>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Flex justify='space-between' align='center'>
                    <Text>Chức năng:</Text>
                    <Service status={data?.service as ServiceType} />
                </Flex>
                <Divider />
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Flex justify='space-between' align='center'>
                    <Text>Loại token:</Text>
                    <Text>{data?.currency}</Text>
                </Flex>
                <Divider />
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Flex justify='space-between' align='center'>
                    <Text>Phần trăm phí:</Text>
                    <Text>{data?.feePercent}%</Text>
                </Flex>
                <Divider />
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Flex justify='space-between' align='center'>
                    <Text>Trạng thái:</Text>
                    <Switch
                        value={data?.isActive}
                        checkedChildren='Bật'
                        unCheckedChildren='Tắt'
                    />
                </Flex>
                <Divider />
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Flex justify='space-between' align='center'>
                    <Text>Phí tối thiểu:</Text>
                    <Text>
                        {formatNumber(
                            Number(data?.minFee),
                            data?.currency === "VNDC" ? 0 : 2
                        )}{" "}
                        {data?.currency}
                    </Text>
                </Flex>
                <Divider />
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Flex justify='space-between' align='center'>
                    <Text>Phí tối đa:</Text>
                    <Text>
                        {formatNumber(
                            Number(data?.maxFee),
                            data?.currency === "VNDC" ? 0 : 2
                        )}{" "}
                        {data?.currency}
                    </Text>
                </Flex>
                <Divider />
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Flex justify='space-between' align='center'>
                    <Text>Tạo bởi:</Text>
                    <Text>{data?.createdBy.fullName}</Text>
                </Flex>
                <Divider />
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Flex justify='space-between' align='center'>
                    <Text>Cập nhật bởi:</Text>
                    <Text>{data?.updatedBy.fullName}</Text>
                </Flex>
                <Divider />
            </Col>

            <Col xl={12} lg={12} md={12} xs={24}>
                <Button
                    danger
                    className='w-full'
                    onClick={() => handleChangeDialog(null)}
                >
                    Đóng
                </Button>
            </Col>
            <Col xl={12} lg={12} md={12} xs={24}>
                <Button onClick={() => setIsEdit(true)} className='w-full'>
                    Chỉnh Sửa
                </Button>
            </Col>
        </Row>
    );
};

export default FeeDetail;
