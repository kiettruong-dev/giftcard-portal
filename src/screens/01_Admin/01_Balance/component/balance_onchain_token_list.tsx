// outsource
import { Table, Typography } from "antd";
// components
// hooks
// function
import { formatNumber } from "@utils";
// constants
// styled

const { Text } = Typography;

const BalanceOnChainTokenList = () => {
    // -------------------------- VAR ---------------------------
    const dataTable = [{ id: 1}]
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "Tên Network",
            dataIndex: "",
            key: "",
        },
        {
            title: "Symbol",
            dataIndex: "",
            key: "",
        },
        {
            title: "Số dư",
            dataIndex: "",
            key: "",
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Table
            size='large'
            dataSource={dataTable}
            className='w-full'
            scroll={{ x: "max-content" }}
            columns={columns}
            loading={false}
            rowKey={(record) => record?.id}
            pagination={{
                total: 100,
                pageSize: 30,
                current: 1,
                showSizeChanger: false,
                showQuickJumper: false,
                showTotal: (total) => {
                    return (
                        <Text strong>Total: {formatNumber(total, 0, 0)}</Text>
                    );
                },
            }}
        />
    );
};
export default BalanceOnChainTokenList;
