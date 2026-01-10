/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import { Button, Flex, Table, Tooltip, Typography } from "antd";
import { FaRegEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// components
import { AccountMethod, AccountStatus, KycStatus } from "@components";
// hooks
import { useUser } from "@hooks";
// function
import { formatNumber, useTruncate } from "@utils";
// constants
import { APP_URL, type KycStatusType, type AccountMethodType, type AccountStatusType } from "@contants";
import { type UserItemType, type UserFilterType } from "@types";
// styled

const { Text } = Typography;

const UserList = () => {
    // -------------------------- VAR ---------------------------
    const { queryUserFilter, handleChangeFilter, useUserlist} = useUser();
    const { data: filter } = queryUserFilter
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    const params: UserFilterType = {
        ...filter,
        status: filter?.status !== "ALL" ? filter?.status : null,
        search: filter?.search?.length ? filter?.search : null,
        kycStatus: filter?.kycStatus !== "ALL" ? filter?.kycStatus : null,
        method: filter?.method !== "ALL" ? filter?.method : null,
    }
    // -------------------------- FUNCTION ----------------------
    const handleChangePagination = (current: number | undefined) => {
        const data = {
            ...filter,
            page: current ? current : 1,
        };
        handleChangeFilter(data);
    };

    const { data: dataTable, isLoading } = useUserlist(params)
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "Mã người dùng",
            dataIndex: "code",
            key: "code",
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
            dataIndex: "email",
            key: "email",
            render:(value: string) => <Text copyable={{text: value}}>{value}</Text>
        },
        {
            title: "Tên người dùng",
            dataIndex: "",
            key: "",
            render:(_, record: UserItemType) => <Text>{record?.firstName}{" "}{record?.lastName}</Text>
        },
        {
            title: "KYC",
            dataIndex: "kycStatus",
            key: "kycStatus",
            render:(value: KycStatusType) => <KycStatus kyc={value} />
        },
        {
            title: "Loại tài khoản",
            dataIndex: "method",
            key: "method",
            render:(value: AccountMethodType) => <AccountMethod method={value} />
        },
        {
            title: "Trạng thái",
            dataIndex: "status",
            key: "status",
            fixed:"right" as const,
            render:(value: AccountStatusType) => <AccountStatus status={value} variant="button" />
        },
        {
            title: "",
            dataIndex: "",
            key: "",
            fixed: "right" as const,
            render: (_, record: UserItemType) => {
                return (
                    <Flex align='center'>
                        <Tooltip title='Xem chi tiết'>
                            <Button
                                type='text'
                                icon={<FaRegEdit size={18} />}
                                onClick={() => {
                                    if(record?._id) {
                                        navigate(APP_URL.USER_DETAIL.replace(":id", record?._id))
                                    }
                                }}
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
            dataSource={dataTable?.users}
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
export default UserList;
