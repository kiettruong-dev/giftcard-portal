// outsource
import { Table, Typography } from "antd";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";
// components
import { AccountStatus } from "@components";
// hooks
import { useUser } from "@hooks";
// function
import { formatNumber } from "@utils";
// constants
import { FORMAT_DATE, type AccountStatusType } from "@contants";
import { type UserChangeStatusHistoryItemType } from "@types";
// styled

const { Text, Paragraph } = Typography;

const UserBankHistoryStatus = ({ userId }: {userId?:string}) => {
    // -------------------------- VAR ---------------------------
    const { queryUserFilter, handleChangeFilter, useBankStatusHistory } = useUser();
    const { data: filter } = queryUserFilter
    const { id } = useParams()
    const params = {
        id: userId ? userId : id?.toString() ?? "",
        params: {
            page: filter?.page,
            pageSize: filter?.pageSize
        },
    }
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const { data, isLoading } = useBankStatusHistory(params)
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
            render: (_, record: UserChangeStatusHistoryItemType) => <Text copyable={{text: record?.performedBy?.email}}>{record?.performedBy?.email}</Text>
        },
        {
            title: "Lý do",
            dataIndex: "reason",
            key: "reason",
            width: 320,
            render:(value: string) => <Paragraph ellipsis={{rows: 2}}>{value}</Paragraph>
        },
        {
            title: "Trạng thái cũ",
            dataIndex: "fromStatus",
            key: "fromStatus",
            render:(value: AccountStatusType) => {
                if(!value) return <Text>Không xác định</Text>
                return (
                    <AccountStatus status={value} />
                )
            }
        },
        {
            title: "Trạng thái mới",
            dataIndex: "toStatus",
            key: "toStatus",
            render:(value: AccountStatusType) => {
                if(!value) return <Text>Không xác định</Text>
                return (
                    <AccountStatus status={value} />
                )
            }
        },
        {
            title: "Ngày thay đổi",
            dataIndex: "createdAt",
            key: "createdAt",
            fixed: "right" as const,
            render:(value: string) => <Text>{dayjs(value).format(FORMAT_DATE)}</Text>
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Table
            size='large'
            dataSource={data?.histories}
            className='w-full'
            scroll={{ x: "max-content" }}
            columns={columns}
            loading={isLoading}
            rowKey={(record) => record?.id}
            pagination={{
                total: data?.paginate?.total,
                pageSize: data?.paginate?.pageSize,
                current: data?.paginate?.page,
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
export default UserBankHistoryStatus;
