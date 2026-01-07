// outsource
import { Button, Flex, Table, Tooltip, Typography } from "antd";
import { FaRegEdit } from "react-icons/fa";
// components
// hooks
// function
import { formatNumber } from "@utils";
import { useNetworkToken } from "@hooks";
// constants
// styled

const { Text } = Typography;

const NetworkList = () => {
    // -------------------------- VAR ---------------------------
    const dataTable = [{ id: 1}]
    const { handleChangeDialog } = useNetworkToken()
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "Logo",
            dataIndex: "",
            key: "",
        },
        {
            title: "Tên Network",
            dataIndex: "",
            key: "",
        },
        {
            title: "Block bắt đầu quét",
            dataIndex: "",
            key: "",
        },
        {
            title: "Block quét gần nhất",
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
                                    type:"NETWORK",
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
export default NetworkList;
