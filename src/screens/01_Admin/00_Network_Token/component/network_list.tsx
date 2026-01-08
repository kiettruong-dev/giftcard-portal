// outsource
import { Button, Flex, Table, Tooltip, Typography } from "antd";
import { FaRegEdit } from "react-icons/fa";
import { PiShareNetworkBold } from "react-icons/pi";
// components
import { AccountStatus, Address, Network } from "@components";
// hooks
import { useNetworkToken } from "@hooks";
// function
import { formatNumber } from "@utils";
// constants
import { ACCOUNT_STATUS } from "@contants";
import { type NetworkItemType } from "@types";
import { useEffect } from "react";
// styled

const { Text } = Typography;

const NetworkList = () => {
    // -------------------------- VAR ---------------------------
    const {
        queryRpcDrawer,
        handleChangeDialog,
        queryNetworkTokenFilter,
        useNetworklist,
        handleChangeFilter,
        handleRpcDrawer,
    } = useNetworkToken();
    const { data: filter } = queryNetworkTokenFilter;
    const { data: drawer } = queryRpcDrawer
    const paramsFilter = {
        page: filter?.page,
        pageSize: filter.pageSize,
        search: filter?.search?.length ? filter?.search : null,
    };
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const { data: networks, isLoading } = useNetworklist(paramsFilter);

    const handleChangePagination = (current: number | undefined) => {
        const data = {
            ...filter,
            page: current ? current : 1,
        };
        handleChangeFilter(data);
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if( drawer?.chainId ) {
            const findNetwork = networks?.networks?.find(( item ) => item?._id === drawer?.chainId )
            handleRpcDrawer({
                chainId: findNetwork?._id,
                rpc: findNetwork?.rpcs ?? [],
            })
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[networks?.networks])
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "ChainID",
            dataIndex: "chainId",
            key: "chainId",
            render: (value: string) => <Text strong>{value}</Text>,
        },
        {
            title: "Symbol",
            dataIndex: "symbol",
            key: "symbol",
            render: (value: string) => <Text strong>{value}</Text>,
        },
        {
            title: "Network",
            dataIndex: "",
            key: "",
            render: (_, record: NetworkItemType) => (
                <Network
                    chainName={record?.chainName}
                    logoUrl={record?.logoUrl}
                />
            ),
        },
        {
            title: "Block bắt đầu quét",
            dataIndex: "startBlock",
            key: "startBlock",
            render:(_, record: NetworkItemType) => <Address block={record?.startBlock} explorerUrl={record?.explorerUrl} />
        },
        {
            title: "Block quét gần nhất",
            dataIndex: "lastScannedBlock",
            key: "lastScannedBlock",
            render:(_, record: NetworkItemType) => <Address block={record?.lastScannedBlock} explorerUrl={record?.explorerUrl} />
        },
        {
            title: "RPC",
            dataIndex: "",
            key: "",
            align: "center" as const,
            render: (_, record: NetworkItemType) => {
                return (
                    <Button
                        type='text'
                        onClick={() =>
                            handleRpcDrawer({
                                chainId: record?._id,
                                rpc: record?.rpcs,
                            })
                        }
                        icon={<PiShareNetworkBold />}
                        size='small'
                    >
                        Xem RPC
                    </Button>
                );
            },
        },
        {
            title: "Trạng thái",
            dataIndex: "isActive",
            key: "isActive",
            fixed: "right" as const,
            render: (value: boolean) => (
                <AccountStatus
                    status={
                        value ? ACCOUNT_STATUS.ACTIVE : ACCOUNT_STATUS.INACTIVE
                    }
                    variant='button'
                />
            ),
        },
        {
            title: "",
            dataIndex: "",
            key: "",
            fixed: "right" as const,
            render: (_, record: NetworkItemType) => {
                return (
                    <Flex align='center'>
                        <Tooltip title='Chỉnh sửa Network'>
                            <Button
                                type='text'
                                icon={<FaRegEdit size={18} />}
                                onClick={() =>
                                    handleChangeDialog({
                                        type: "NETWORK",
                                        action: "EDIT",
                                        data: record,
                                    })
                                }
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
            dataSource={networks?.networks}
            className='w-full'
            scroll={{ x: "max-content" }}
            columns={columns}
            loading={isLoading}
            rowKey={(record) => record?._id}
            pagination={{
                total: networks?.paginate?.total,
                pageSize: networks?.paginate?.pageSize,
                current: networks?.paginate?.page,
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
export default NetworkList;
