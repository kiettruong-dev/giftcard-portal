/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import { Button, Flex, Table, Tooltip, Typography } from "antd";
import dayjs from "dayjs";
import { FaRegEdit } from "react-icons/fa";
// components
import { Action } from "@components";
// hooks
import { useSystem, useUser } from "@hooks";
// function
import { formatNumber, useTruncate } from "@utils";
// constants
import { FORMAT_DATE, type ActionType } from "@contants";
import { type AuditLogItemType } from "@types";
import { useParams } from "react-router-dom";
// styled

const { Text } = Typography;

const UserBankHistoryList = ({userId}:{userId?: string}) => {
    // -------------------------- VAR ---------------------------
    const { useUserBankHistory } = useUser();
    const { queryAuditFilter, handleChangeFilter, handleDialogDetail } = useSystem()
    const { data: filter } = queryAuditFilter
    const { id } = useParams()
    // -------------------------- STATE -------------------------
    const params = {
        id: userId ? userId : id?.toString() ?? "" ,
        params: {
            page: filter?.page,
            pageSize: filter?.pageSize
        }
    }
    // -------------------------- FUNCTION ----------------------
    const handleChangePagination = (current: number | undefined) => {
        const data = {
            ...filter,
            page: current ? current : 1,
        };
        handleChangeFilter(data);
    };

    const { data: dataTable, isLoading } = useUserBankHistory(params)
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "#",
            dataIndex: "_id",
            key: "_id",
            render: (value: string) => {
                return (
                    <Tooltip title={value}>
                        <Text copyable={{text: value}} strong>{useTruncate(value, 3, 3)}</Text>
                    </Tooltip>
                )
            }
        },
        {
            title: "Email",
            dataIndex: "",
            key: "",
            render:(_, record: AuditLogItemType) => <Text copyable={{text: record?.performedBy?.email}}>{record?.performedBy?.email}</Text>
        },
        {
            title: "Module",
            dataIndex: "entity",
            key: "entity",
        },
        {
            title: "Hành động",
            dataIndex: "action",
            key: "action",
            render:(value: ActionType) => <Action action={value}/>
        },
        {
            title: "Ngày thực hiện",
            dataIndex: "createdAt",
            key: "createdAt",
            render:(value: string) => <Text>{dayjs(value).format(FORMAT_DATE)}</Text>
        },
        {
            title: "",
            dataIndex: "",
            key: "",
            fixed: "right" as const,
            render: (_, record: AuditLogItemType) => {
                return (
                    <Flex align='center'>
                        <Tooltip title='Xem chi tiết'>
                            <Button
                                type='text'
                                icon={<FaRegEdit size={18} />}
                                onClick={() => handleDialogDetail(record)}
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
            dataSource={dataTable?.histories}
            className='w-full'
            scroll={{ x: "max-content" }}
            columns={columns}
            loading={isLoading}
            rowKey={(record) => record?._id}
            pagination={{
                total: dataTable?.paginate?.total,
                pageSize: dataTable?.paginate?.pageSize,
                current: dataTable?.paginate?.page,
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
export default UserBankHistoryList;
