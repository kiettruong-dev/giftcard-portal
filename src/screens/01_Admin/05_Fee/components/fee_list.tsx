/* eslint-disable react-hooks/rules-of-hooks */
// outsource
import {
    Button,
    Flex,
    Popconfirm,
    Switch,
    Table,
    type TableColumnType,
    Tooltip,
} from "antd";
import { type FeeItemType } from "src/types/fee/fee.type";
import Text from "antd/es/typography/Text";
import { FaRegEdit } from "react-icons/fa";
// components
import { Service } from "@components";
// hooks
import { useFee } from "@hooks";
// function
import { formatNumber, useTruncate } from "@utils";
// constants
import { type ServiceType } from "@contants";
// styled

const FeeList = () => {
    // -------------------------- VAR ---------------------------
    const {
        queryFeeFilter,
        handleChangeFilter,
        useFeeList,
        handleChangeDialog,
        mutationChangeStatus,
    } = useFee();
    const { data: filter } = queryFeeFilter;
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const { data: dataTable, isLoading } = useFeeList(filter);
    const handleChangePagination = (current: number | undefined) => {
        const data = {
            ...filter,
            page: current ? current : 1,
        };
        handleChangeFilter(data);
    };
    const handleDetail = (record: FeeItemType) => {
        handleChangeDialog({ type: "FEE", action: "EDIT", data: record });
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns: TableColumnType<FeeItemType>[] = [
        {
            title: "Mã Phí",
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
            title: "Chức Năng",
            dataIndex: "service",
            key: "service",
            render(value: string) {
                return <Service status={value as ServiceType} />;
            },
        },
        {
            title: "Loại Token",
            dataIndex: "currency",
            key: "currency",
        },
        {
            title: "Phần Trăm Phí",
            dataIndex: "feePercent",
            key: "feePercent",
            render(value: number) {
                return `${value}%`;
            },
        },
        {
            title: "Mức Phí Tối Thiểu",
            dataIndex: "minFee",
            key: "minFee",
            render(value: string, record) {
                const minDigits = record.currency === "VNDC" ? 0 : 2;
                const maxDigits = record.currency === "VNDC" ? 0 : 6;
                return (
                    <Text>
                        {formatNumber(Number(value), minDigits, maxDigits)}{" "}
                        {record.currency}
                    </Text>
                );
            },
        },
        {
            title: "Mức Phí Tối Đa",
            dataIndex: "maxFee",
            key: "maxFee",
            render(value: string, record) {
                const minDigits = record.currency === "VNDC" ? 0 : 2;
                const maxDigits = record.currency === "VNDC" ? 0 : 6;
                return (
                    <Text>
                        {formatNumber(Number(value), minDigits, maxDigits)}{" "}
                        {record.currency}
                    </Text>
                );
            },
        },
        {
            title: "Trạng Thái",
            dataIndex: "isActive",
            key: "isActive",
            fixed: "right",
            render(value: boolean, record) {
                return (
                    <Popconfirm
                        title='Bạn có chắc chắn muốn thay đổi trạng thái?'
                        okText='Đồng ý'
                        cancelText='Hủy'
                        onConfirm={() =>
                            mutationChangeStatus.mutate({
                                id: record._id,
                                isActive: !record.isActive,
                            })
                        }
                    >
                        <Switch
                            checked={value}
                            checkedChildren='Bật'
                            unCheckedChildren='Tắt'
                        />
                    </Popconfirm>
                );
            },
        },
        {
            title: "Hoạt Động",
            key: "action",
            fixed: "right",
            render: (_, record) => {
                return (
                    <Flex align='center'>
                        <Tooltip title='Xem chi tiết'>
                            <Button
                                type='text'
                                icon={<FaRegEdit size={18} />}
                                onClick={() => {
                                    handleDetail(record);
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
            dataSource={dataTable?.items}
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

export default FeeList;
