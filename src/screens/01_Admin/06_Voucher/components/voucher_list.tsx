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
import { VoucherImage, VoucherStatus } from "@components";
// hooks
import { useGolbal, useVoucher } from "@hooks";
// function
import { converPrice, formatNumber, useTruncate } from "@utils";
// constants
import {
    FORMAT_DATE,
    PAGE_SIZE_OPTIONS,
    type SocialType,
    VOUCHER_STATUS,
    type VoucherStatusType,
} from "@contants";
import { type VoucherFilterType, type VoucherItemType } from "@types";
import { FaRegEdit } from "react-icons/fa";
// styled

const { Text } = Typography;

const VoucherList = () => {
    // -------------------------- VAR ---------------------------
    const { useTokenPrice } = useGolbal();
    const { data: tokenPrices } = useTokenPrice();
    const {
        queryVocuherFilter,
        handleChangeFilter,
        useVoucherList,
        handleDialogDetail,
    } = useVoucher();
    const { data: filter } = queryVocuherFilter;
    // -------------------------- STATE -------------------------
    const params: VoucherFilterType = {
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
    const { data: dataTable, isLoading } = useVoucherList(params);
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
            render: (_, record: VoucherItemType) => {
                return (
                    <Text strong>
                        {formatNumber(record?.price)} {record?.token.symbol}
                    </Text>
                );
            },
        },
        {
            title: "Loại Voucher",
            dataIndex: "",
            key: "",
            render: (_, record: VoucherItemType) => (
                <VoucherImage
                    chainId={Number(record?.chain?.chainId)}
                    value={record?.price}
                    price={Number(
                        converPrice(
                            tokenPrices,
                            record?.price,
                            record?.token?.symbol
                        )
                    )}
                />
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
            render: (value: {
                _id: string;
                logoUrl: string;
                name: string;
                socialLinks: SocialType[];
            }) => <Text>{value.name}</Text>,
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
            render: (_, record: VoucherItemType) => {
                return (
                    <Tooltip title='Xem chi tiết'>
                        <Button
                            onClick={() =>
                                handleDialogDetail({
                                    type: "VOUCHER",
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
            dataSource={dataTable?.vouchers}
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
                showTotal: (total) => {
                    return (
                        <Text strong>Total: {formatNumber(total, 0, 0)}</Text>
                    );
                },
            }}
            onChange={(pagination) => handleChangePagination(pagination)}
        />
    );
};
export default VoucherList;
