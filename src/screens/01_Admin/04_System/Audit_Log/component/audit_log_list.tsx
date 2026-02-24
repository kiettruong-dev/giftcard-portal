/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import { Button, Flex, Table, Tooltip, Typography } from "antd";
import dayjs from "dayjs";
import { FaRegEdit } from "react-icons/fa";
// components
import { Action } from "@components";
// hooks
import { useSystem } from "@hooks";
// function
import { formatNumber, useTruncate } from "@utils";
// constants
import { type ActionType, FORMAT_DATE } from "@contants";
import { type AuditLogItemType, type AuditLogFilterType } from "@types";
// styled

const { Text } = Typography;

const AuditLogList = () => {
    // -------------------------- VAR ---------------------------
    const { queryAuditFilter, handleChangeFilter, useAuditLoglist, handleDialogDetail } = useSystem();
    const { data: filter } = queryAuditFilter
    // -------------------------- STATE -------------------------
    const params: AuditLogFilterType = {
        ...filter,
        search: filter?.search?.length ? filter?.search : null,
        action: filter?.action === "ALL" ? null : filter?.action
    }
    // -------------------------- FUNCTION ----------------------
    const handleChangePagination = (current: number | undefined) => {
        const data = {
            ...filter,
            page: current ? current : 1,
        };
        handleChangeFilter(data);
    };

    const { data: dataTable, isLoading } = useAuditLoglist(params)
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
            render:(_, record: AuditLogItemType) => {
                if( !record?.performedBy?.email) return null
                return <Text copyable={{text: record?.performedBy?.email}}>{record?.performedBy?.email}</Text>
            }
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
            dataSource={dataTable?.list}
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
export default AuditLogList;
