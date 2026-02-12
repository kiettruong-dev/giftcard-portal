// outsource
import { Button, Flex, Layout } from "antd";
import Col from "antd/es/grid/col";
import Row from "antd/es/grid/row";
import Title from "antd/es/typography/Title";
// components
import FeeList from "./components/fee_list";
import FeeFilter from "./components/fee_filter";
import DialogFeeAdd from "./dialog/dialog_fee_add";
import DialogFeeEdit from "./dialog/dialog_fee_edit";
// hooks
import { useFee } from "@hooks";
// function
// constants
// styled
const Fee = () => {
    // -------------------------- VAR ---------------------------
    const { handleChangeDialog } = useFee();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Layout.Content>
            <Row className='custom-container-page' gutter={[0, 10]}>
                <Flex
                    justify='space-between'
                    align='center'
                    wrap
                    gap={16}
                    className='w-full p-22'
                >
                    <Title level={3} className='m-0'>
                        Danh sách phí
                    </Title>
                    <Button
                        type='primary'
                        size='small'
                        onClick={() =>
                            handleChangeDialog({ type: "FEE", action: "ADD" })
                        }
                    >
                        Thêm Cấu Hình
                    </Button>
                </Flex>
                <Col span={24}>
                    <FeeFilter />
                </Col>
                <Col span={24}>
                    <FeeList />
                </Col>
            </Row>
            <DialogFeeAdd />
            <DialogFeeEdit />
        </Layout.Content>
    );
};

export default Fee;
