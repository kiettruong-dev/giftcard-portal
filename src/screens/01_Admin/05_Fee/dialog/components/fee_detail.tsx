// outsource
import Text from "antd/es/typography/Text";
import { Button, Col, Divider, Flex, Popconfirm, Row, Switch } from "antd";
// components
import { Service } from "@components";
// hooks
import { useFee } from "@hooks";
// function
import { formatNumber } from "@utils";
// constants
import { type ServiceType } from "@contants";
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
    const { handleChangeDialog, mutationChangeStatus } = useFee();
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
                    <Popconfirm
                        title='Bạn có chắc chắn muốn thay đổi trạng thái?'
                        okText='Đồng ý'
                        cancelText='Hủy'
                        onConfirm={() =>
                            mutationChangeStatus.mutate({
                                id: data?._id || "",
                                isActive: !data?.isActive,
                            })
                        }
                    >
                        <Switch
                            checked={data?.isActive}
                            checkedChildren='Bật'
                            unCheckedChildren='Tắt'
                        />
                    </Popconfirm>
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
            <Col span={24}>
                <Row gutter={[24, 24]}>
                    <Col xl={12} lg={12} md={12} sm={12} xs={24}>
                        <Button
                            danger
                            className='w-full'
                            onClick={() => handleChangeDialog(null)}
                            size='small'
                        >
                            Đóng
                        </Button>
                    </Col>
                    <Col xl={12} lg={12} md={12} sm={12} xs={24}>
                        <Button
                            type='primary'
                            onClick={() => setIsEdit(true)}
                            className='w-full'
                            size='small'
                        >
                            Chỉnh Sửa
                        </Button>
                    </Col>
                </Row>
            </Col>
        </Row>
    );
};

export default FeeDetail;
