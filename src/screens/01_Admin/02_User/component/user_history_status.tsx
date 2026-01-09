// outsource
import { Table, Typography } from "antd";
// components
// hooks
import { useUser } from "@hooks";
// function
import { formatNumber } from "@utils";
// constants
// styled

const { Text } = Typography;

const UserHistoryStatus = () => {
    // -------------------------- VAR ---------------------------
    const { queryUserFilter, handleChangeFilter} = useUser();
    const { data: filter } = queryUserFilter
    const dataTable = [{id: 1}]
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleChangePagination = (current: number | undefined) => {
        const data = {
            ...filter,
            page: current ? current : 1,
        };
        handleChangeFilter(data);
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "Người duyệt",
            dataIndex: "",
            key: "",
        },
        {
            title: "Lý do",
            dataIndex: "",
            key: "",
        },
        {
            title: "Trạng thái cũ",
            dataIndex: "",
            key: "",
        },
        {
            title: "Trạng thái mới",
            dataIndex: "",
            key: "",
        },
        {
            title: "Ngày thay đổi",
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
            onChange={({ current }) => handleChangePagination(current)}
        />
    );
};
export default UserHistoryStatus;
