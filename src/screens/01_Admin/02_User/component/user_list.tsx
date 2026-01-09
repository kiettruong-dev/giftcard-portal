// outsource
import { Button, Flex, Table, Tooltip, Typography } from "antd";
import { FaRegEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// components
// hooks
import { useUser } from "@hooks";
// function
import { formatNumber } from "@utils";
import { APP_URL } from "@contants";
// constants
// styled

const { Text } = Typography;

const UserList = () => {
    // -------------------------- VAR ---------------------------
    const { queryUserFilter, handleChangeFilter} = useUser();
    const { data: filter } = queryUserFilter
    const dataTable = [{id: 1}]
    const navigate = useNavigate()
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
            title: "Mã người dùng",
            dataIndex: "",
            key: "",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Tên người dùng",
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
            fixed: "right" as const,
            render: (_, _record) => {
                return (
                    <Flex align='center'>
                        <Tooltip title='Xem chi tiết'>
                            <Button
                                type='text'
                                icon={<FaRegEdit size={18} />}
                                onClick={() => navigate(APP_URL.USER_DETAIL.replace(":id", _record?.id))}
                            />
                        </Tooltip>
                    </Flex>
                );
            },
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
export default UserList;
