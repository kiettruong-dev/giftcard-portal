// outsource
import { Button, Flex, Table, Tooltip, Typography } from "antd";
import { FaRegEdit } from "react-icons/fa";
// components
import { AccountStatus, Address, Network, Symbol } from "@components";
// hooks
import { useNetworkToken } from "@hooks";
// function
import { formatNumber } from "@utils";
// constants
import {
    type TokenItemType,
    type NetworkTokenFilterType,
    type NetworkItemType,
} from "@types";
import { ACCOUNT_STATUS } from "@contants";
// styled

const { Text } = Typography;

const TokenList = () => {
    // -------------------------- VAR ---------------------------
    const { queryNetworkTokenFilter, handleChangeDialog, useTokenlist } = useNetworkToken();
    const { data: filter } = queryNetworkTokenFilter;
    const params: NetworkTokenFilterType = {
        ...filter,
        search: filter?.search?.length ? filter?.search : null,
        chainId: filter?.chainId ? filter?.chainId : null,
        isTestnet:
            filter?.isTestnet !== "ALL" &&
            typeof filter?.isTestnet === "boolean"
                ? filter?.isTestnet
                : null,
    };

    const { data: dataTable, isLoading } = useTokenlist(params);
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "Symbol",
            dataIndex: "symbol",
            key: "symbol",
            render: (_, record: TokenItemType) => <Symbol token={record} />,
        },
        {
            title: "Tên Network",
            dataIndex: "chain",
            key: "chain",
            render: (value: NetworkItemType) => <Network chainName={value?.chainName} logoUrl={value?.logoUrl} />,
        },
        {
            title: "Decimals",
            dataIndex: "decimals",
            key: "decimals",
            align: "right" as const,
        },
        {
            title: "Địa chỉ Token",
            dataIndex: "tokenAddress",
            key: "tokenAddress",
            render: (_, record: TokenItemType) => (
                <Address
                    address={record?.tokenAddress}
                    explorerUrl={record?.chain?.explorerUrl}
                    type='token'
                />
            ),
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
            fixed:"right" as const,
            render: (_, record: TokenItemType) => {
                return (
                    <Flex align='center'>
                        <Tooltip title='Chỉnh sửa'>
                            <Button
                                type='text'
                                icon={<FaRegEdit size={18} />}
                                onClick={() =>
                                    handleChangeDialog({
                                        type: "TOKEN",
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
            dataSource={dataTable?.tokens}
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
        />
    );
};
export default TokenList;
