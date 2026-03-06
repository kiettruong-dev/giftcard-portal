/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import {
    Button,
    Table,
    Tooltip,
    Typography,
    type TablePaginationConfig,
} from "antd";
import dayjs from "dayjs";
// components
import { MarketplaceStatus } from "@components";
// hooks
import { useMarketplace } from "@hooks";
// function
import { formatNumber, useTruncate } from "@utils";
// constants
import {
    FORMAT_DATE,
    MARKETPLACE_STATUS,
    type MarketplaceStatusType,
    PAGE_SIZE_OPTIONS,
} from "@contants";
import { type MarketplaceFilterType, type MarketplaceItemType } from "@types";
import { FaRegEdit } from "react-icons/fa";

const { Text } = Typography;

const MarketplaceList = () => {
    // -------------------------- VAR ---------------------------
    const {
        queryFilter,
        handleChangeFilter,
        useMarketplaceList,
        handleDialogDetail,
    } = useMarketplace();
    const { data: filter } = queryFilter;
    // -------------------------- STATE -------------------------
    const params: MarketplaceFilterType = {
        ...filter,
        search: filter?.search?.length ? filter?.search : null,
        status:
            filter?.status !== MARKETPLACE_STATUS.ALL ? filter?.status : null,
    };
    // -------------------------- FUNCTION ----------------------
    const handleChangePagination = (pagination: TablePaginationConfig) => {
        const data = {
            ...filter,
            page: Number(pagination?.current),
            pageSize: Number(pagination?.pageSize),
        };
        handleChangeFilter(data);
    };
    const { data: dataTable, isLoading } = useMarketplaceList(params);
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "Code",
            dataIndex: "_id",
            key: "_id",
            render: (value: string) => (
                <Tooltip title={value}>
                    <Text copyable={{ text: value }} strong>
                        {useTruncate(value, 3, 3)}
                    </Text>
                </Tooltip>
            ),
        },
        {
            title: "Mệnh giá",
            dataIndex: "voucherToken",
            key: "voucherToken",
            render: (voucherToken: MarketplaceItemType["voucherToken"]) => (
                <Text strong>
                    {formatNumber(voucherToken.price, 0, 0)}{" "}
                    {voucherToken.token.symbol}
                </Text>
            ),
        },
        {
            title: "Giá niêm yết",
            dataIndex: "salePrice",
            key: "salePrice",
            render: (salePrice: number) => (
                <Text strong>{formatNumber(salePrice, 0, 0)} VND</Text>
            ),
        },
        {
            title: "Trạng thái",
            dataIndex: "status",
            key: "status",
            fixed: "right" as const,
            width: 200,
            render: (value: MarketplaceStatusType) => (
                <MarketplaceStatus
                    status={value}
                    variant='button'
                    $width='100%'
                />
            ),
        },
        {
            title: "Merchant",
            dataIndex: "merchant",
            key: "merchant",
            render: (value: any) => <Text>{value?.name}</Text>,
        },

        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (value: string) => (
                <Text>{dayjs(value).format(FORMAT_DATE)}</Text>
            ),
        },
        {
            title: "Ngày cập nhật",
            dataIndex: "updatedAt",
            key: "updatedAt",
            render: (value: string) => (
                <Text>{dayjs(value).format(FORMAT_DATE)}</Text>
            ),
        },
        {
            title: "",
            dataIndex: "",
            key: "",
            fixed: "right" as const,
            render: (_, record: MarketplaceItemType) => {
                return (
                    <Tooltip title='Xem chi tiết'>
                        <Button
                            onClick={() =>
                                handleDialogDetail({
                                    type: "MARKETPLACE",
                                    data: record,
                                })
                            }
                            type='text'
                            icon={<FaRegEdit size={18} />}
                        />
                    </Tooltip>
                );
            },
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Table
            size='large'
            dataSource={dataTable?.items}
            className='w-full'
            scroll={{ x: "max-content" }}
            columns={columns}
            loading={isLoading}
            rowKey={(record) => record?._id}
            pagination={{
                total: Number(dataTable?.paginate?.total),
                pageSize: Number(dataTable?.paginate?.pageSize),
                current: Number(dataTable?.paginate?.page),
                showSizeChanger: true,
                showQuickJumper: false,
                pageSizeOptions: PAGE_SIZE_OPTIONS,
                showTotal: (total) => (
                    <Text strong>Total: {formatNumber(total, 0, 0)}</Text>
                ),
            }}
            onChange={(pagination) => handleChangePagination(pagination)}
        />
    );
};
export default MarketplaceList;
