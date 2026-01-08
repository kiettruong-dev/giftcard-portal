// outsource
import {
    Button,
    Drawer,
    Flex,
    Popconfirm,
    Table,
    Tooltip,
    Typography,
} from "antd";
import dayjs from "dayjs";
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";
// components
import { AccountStatus } from "@components";
// hooks
import { useNetworkToken } from "@hooks";
// function
// constants
import { ACCOUNT_STATUS, FORMAT_DATE } from "@contants";
import { type RpcItemType } from "@types";
// styled

const { Text, Paragraph } = Typography;

const DialogRpcList = () => {
    // -------------------------- VAR ---------------------------
    const {
        queryRpcDrawer,
        handleRpcDrawer,
        handleRpcDialog,
        mutationRpcDelete,
    } = useNetworkToken();
    const { data } = queryRpcDrawer;
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        handleRpcDrawer(null);
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns = [
        {
            title: "RPC",
            dataIndex: "url",
            key: "url",
        },
        {
            title: "Độ ưu tiên",
            dataIndex: "priority",
            key: "priority",
            align: "right" as const,
        },
        {
            title: "Trạng thái",
            dataIndex: "isActive",
            key: "isActive",
            render: (value: boolean) => (
                <AccountStatus
                    status={
                        value ? ACCOUNT_STATUS.ACTIVE : ACCOUNT_STATUS.INACTIVE
                    }
                />
            ),
        },
        {
            title: "Số lần lỗi",
            dataIndex: "failCount",
            key: "failCount",
            align: "right" as const,
        },
        {
            title: "Lần lỗi gần nhất",
            dataIndex: "lastFailAt",
            key: "lastFailAt",
            render: (value: string) => (
                <Text>{value ? dayjs(value).format(FORMAT_DATE) : null}</Text>
            ),
        },
        {
            title: "Thông báo lỗi gần nhất",
            dataIndex: "lastError",
            key: "lastError",
            width: 220,
            render: (value: string) => (
                <Paragraph ellipsis={{ rows: 2 }}>{value}</Paragraph>
            ),
        },
        {
            title: "",
            dataIndex: "",
            key: "",
            fixed: "right" as const,
            render: (_, record: RpcItemType) => {
                return (
                    <Flex align='center'>
                        <Tooltip title='Chỉnh sửa'>
                            <Button
                                type='text'
                                icon={<FaRegEdit />}
                                onClick={() =>
                                    handleRpcDialog({
                                        chainId: data?.chainId,
                                        rpc: record,
                                    })
                                }
                            />
                        </Tooltip>
                        <Popconfirm
                            title='Xoá RPC'
                            description='Bạn có chắc chắn muốn xoá RPC không?'
                            okText='Xác nhận'
                            cancelText='Huỷ'
                            onConfirm={() => {
                                if (data?.chainId && record?._id) {
                                    mutationRpcDelete.mutate({
                                        id: data?.chainId,
                                        rpcs: record?._id,
                                    });
                                }
                            }}
                        >
                            <Button
                                type='text'
                                icon={<MdOutlineDelete size={18} />}
                                danger
                                disabled={mutationRpcDelete.isPending}
                            />
                        </Popconfirm>
                    </Flex>
                );
            },
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Drawer
            open={Boolean(data)}
            onClose={handleClose}
            closeIcon={false}
            title='Danh sách RPC'
            size='large'
        >
            <Flex vertical gap={16}>
                <Flex justify='end'>
                    <Button
                        type='primary'
                        size='small'
                        disabled={
                            data?.rpc !== undefined && data?.rpc?.length >= 5
                        }
                        onClick={() =>
                            handleRpcDialog({
                                chainId: data?.chainId,
                                rpc: undefined,
                            })
                        }
                    >
                        Thêm RPC
                    </Button>
                </Flex>
                <Table
                    size='large'
                    dataSource={data?.rpc ?? []}
                    className='w-full'
                    scroll={{ x: "max-content" }}
                    columns={columns}
                    pagination={false}
                />
            </Flex>
        </Drawer>
    );
};
export default DialogRpcList;
