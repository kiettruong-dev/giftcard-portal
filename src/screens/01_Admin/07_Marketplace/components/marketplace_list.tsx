/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import {
    Table,
    Tooltip,
    Typography,
    type TablePaginationConfig,
} from "antd";
import dayjs from "dayjs";
// components
import { VoucherStatus } from "@components";
// hooks
import { useGolbal, useMarketplace } from "@hooks";
// function
import { converPrice, formatNumber, useTruncate } from "@utils";
// constants
import {
    FORMAT_DATE,
    PAGE_SIZE_OPTIONS,
    VOUCHER_STATUS,
    type VoucherStatusType,
} from "@contants";
import { type MarketplaceFilterType, type MarketplaceItemType } from "@types";

const { Text } = Typography;

const MarketplaceList = () => {
    // -------------------------- VAR ---------------------------
    const { useTokenPrice } = useGolbal();
    const { data: tokenPrices } = useTokenPrice();
    const {
        queryFilter,
        handleChangeFilter,
        useMarketplaceList,
    } = useMarketplace();
    const { data: filter } = queryFilter;
    // -------------------------- STATE -------------------------
    const params: MarketplaceFilterType = {
        ...filter,
        search: filter?.search?.length ? filter?.search : null,
        status: filter?.status !== VOUCHER_STATUS.ALL ? filter?.status : null,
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
            dataIndex: "code",
            key: "code",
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
            dataIndex: "",
            key: "",
            render: (_: unknown, record: MarketplaceItemType) => (
                <Text strong>
                    {formatNumber(record?.price)} {record?.token?.symbol}
                </Text>
            ),
        },
        {
            title: "Giá niêm yết",
            dataIndex: "",
            key: "",
            render: (_: unknown, record: MarketplaceItemType) => (
                <Text strong>
                    {formatNumber(
                        converPrice(
                            tokenPrices,
                            record?.salePrice,
                            record?.token?.symbol
                        )
                    )} VND
                </Text>
            ),
        },
        {
            title: "Trạng thái",
            dataIndex: "status",
            key: "status",
            fixed: "right" as const,
            width: 200,
            render: (value: VoucherStatusType) => (
                <VoucherStatus status={value} variant='button' $width='100%' />
            ),
        },
        {
            title: "Merchant",
            dataIndex: "merchant",
            key: "merchant",
            render: (value: MarketplaceItemType["merchant"]) => (
                <Text>{value?.name}</Text>
            ),
        },
        {
            title: "Người bán",
            dataIndex: "seller",
            key: "seller",
            render: (value: MarketplaceItemType["seller"]) => (
                <Text>{value?.email}</Text>
            ),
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
