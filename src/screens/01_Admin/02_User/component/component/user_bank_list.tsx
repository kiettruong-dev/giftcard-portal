/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import { Table, Tooltip, Typography } from "antd";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";
// components
import { AccountStatus } from "@components";
// hooks
import { useUser } from "@hooks";
// function
import { formatNumber, useTruncate } from "@utils";
// constants
import {
    FORMAT_DATE,
    type AccountStatusType
} from "@contants";
// styled

const { Text } = Typography;

const UserBankList = ({userId}:{userId?: string}) => {
    // -------------------------- VAR ---------------------------
    const { queryUserBankFilter, handleChangeBankFilter, useUserBankList } = useUser();
    const { data: filter } = queryUserBankFilter;
    const { id } = useParams();
    // -------------------------- STATE -------------------------
    const params = {
        id: userId ? userId : id?.toString() ?? "",
        params: {
            page: filter?.page ,
            pageSize: filter?.pageSize,
            status: filter?.status !== "ALL" ? filter?.status : null,
            search: filter?.search?.length ? filter?.search : null,
        },
    };
    // -------------------------- FUNCTION ----------------------
    const handleChangePagination = (current: number | undefined) => {
        const data = {
            ...filter,
            page: current ? current : 1,
        };
        handleChangeBankFilter(data);
    };

    const { data: dataTable, isLoading } = useUserBankList(params);
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "ID",
            dataIndex: "code",
            key: "code",
            render: (value: string) => {
                return (
                    <Tooltip title={value}>
                        <Text copyable={{ text: value }} strong>
                            {useTruncate(value, 3, 3)}
                        </Text>
                    </Tooltip>
                );
            },
        },
        {
            title: "Bank Code",
            dataIndex: "bankCode",
            key: "bankCode",
            render: (value: string) => (
                <Text copyable={{ text: value }}>{value}</Text>
            ),
        },
        {
            title: "Ngân hàng",
            dataIndex: "bankName",
            key: "bankName",
        },
        {
            title: "Số tài khoản",
            dataIndex: "accountNumber",
            key: "accountNumber",
        },
        {
            title: "Chủ tài khoản",
            dataIndex: "accountName",
            key: "accountName",
        },
        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
            key: "createdAt",
            render:(value: string) => <Text>{dayjs(value).format(FORMAT_DATE)}</Text>
        },
        {
            title: "Trạng thái",
            dataIndex: "status",
            key: "status",
            fixed: "right" as const,
            render: (value: AccountStatusType) => (
                <AccountStatus status={value} variant='button' />
            ),
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Table
            size='large'
            dataSource={dataTable?.bankAccounts}
            className='w-full'
            scroll={{ x: "max-content" }}
            columns={columns}
            loading={isLoading}
            rowKey={(record) => record?._id}
            pagination={{
                total: dataTable?.pagination?.total,
                pageSize: dataTable?.pagination?.pageSize,
                current: dataTable?.pagination?.page,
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
export default UserBankList;
