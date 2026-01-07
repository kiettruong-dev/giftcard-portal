// outsource
import { Button, Flex, Table, Tooltip, Typography } from "antd";
import { FaRegEdit } from "react-icons/fa";
// components
// hooks
import { useNetworkToken } from "@hooks";
// function
import { formatNumber } from "@utils";
// constants
// styled

const { Text } = Typography;

const TokenList = () => {
    // -------------------------- VAR ---------------------------
    const dataTable = [{ id: 1}]
    const { handleChangeDialog } = useNetworkToken()
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "Symbol",
            dataIndex: "",
            key: "",
        },
        {
            title: "Tên Network",
            dataIndex: "",
            key: "",
        },
        {
            title: "Decimals",
            dataIndex: "",
            key: "",
        },
        {
            title: "Địa chỉ Token",
            dataIndex: "",
            key: "",
        },
        {
            title: "Trạng thái",
            dataIndex: "",
            key: "",
        },
        {
            title: "",
            dataIndex: "",
            key: "",
            render: (_, _record) => {
                return (
                    <Flex align="center">
                        <Tooltip title="Chỉnh sửa">
                            <Button 
                                type="text"
                                icon={<FaRegEdit size={18} />}
                                onClick={() => handleChangeDialog({
                                    type:"TOKEN",
                                    action: "EDIT",
                                    data: _record
                                })}
                            />
                        </Tooltip>
                    </Flex>
                )
            }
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
export default TokenList;
