/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import { Button, Flex, Table, Tooltip, Typography } from "antd";
import { FaRegEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
// components
import { AccountStatus } from "@components";
// hooks
import { useMerchant } from "@hooks";
// function
import { formatNumber, useTruncate } from "@utils";
// constants
import { APP_URL, FORMAT_DATE, type AccountStatusType } from "@contants";
import { type MerchantItemType, type MerchantFilterType } from "@types";
// styled

const { Text } = Typography;

const MerchantList = () => {
    // -------------------------- VAR ---------------------------
    const { queryUserFilter, handleChangeFilter, useMerchantList} = useMerchant();
    const { data: filter } = queryUserFilter
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    const params: MerchantFilterType = {
        ...filter,
        status: filter?.status !== "ALL" ? filter?.status : null,
        search: filter?.search?.length ? filter?.search : null,
    }
    // -------------------------- FUNCTION ----------------------
    const handleChangePagination = (current: number | undefined) => {
        const data = {
            ...filter,
            page: current ? current : 1,
        };
        handleChangeFilter(data);
    };

    const { data: dataTable, isLoading } = useMerchantList(params)
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "Mã Merchant",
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
            render:(value: string) => {
                if( !value ) return null
                return <Text copyable={{text: value}}>{value}</Text>
            }
        },
        {
            title: "Tên Merchant",
            dataIndex: "businessName",
            key: "businessName",
            render:(value:string) => <Text copyable={{text: value}}>{value}</Text>
        },
        {
            title: "Trạng thái",
            dataIndex: "status",
            key: "status",
            fixed:"right" as const,
            render:(value: AccountStatusType) => <AccountStatus status={value} variant="button" />
        },
        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
            key: "createdAt",
            render:(value: string) => <Text>{dayjs(value).format(FORMAT_DATE)}</Text>
        },
        {
            title: "",
            dataIndex: "",
            key: "",
            fixed: "right" as const,
            render: (_, record: MerchantItemType) => {
                return (
                    <Flex align='center'>
                        <Tooltip title='Xem chi tiết'>
                            <Button
                                type='text'
                                icon={<FaRegEdit size={18} />}
                                onClick={() => {
                                    if(record?._id) {
                                        navigate(APP_URL.MERCHANT_DETAIL.replace(":id", record?._id))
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
            dataSource={dataTable?.merchants}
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
export default MerchantList;
