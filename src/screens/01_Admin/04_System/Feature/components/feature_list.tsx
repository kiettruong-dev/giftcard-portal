// outsource
import { Switch, Table, Tag, Tooltip, type TableColumnType } from "antd";
import Paragraph from "antd/es/typography/Paragraph";
import Text from "antd/es/typography/Text";
// components
// hooks
import { useSystem } from "@hooks";
// function
import { formatNumber } from "@utils";
// constants
import { type FeatureItemType } from "@types";
// styled

const FeatureList = () => {
    // -------------------------- VAR ---------------------------
    const {
        useFeatureList,
        queryFeatureFilter,
        handleChangeFeatureFilter,
        handleChangeDialog,
    } = useSystem();
    const data = useFeatureList(queryFeatureFilter.data);
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleChangePagination = (current: number | undefined) => {
        const data = {
            ...queryFeatureFilter.data,
            page: current ? current : 1,
        };
        handleChangeFeatureFilter(data);
    };
    const handleDetail = (id: string, isEnable: boolean) => {
        handleChangeDialog({
            type: "FEATURE",
            action: "CONFIRM",
            data: { id, isEnable },
        });
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const columns: TableColumnType<FeatureItemType>[] = [
        {
            title: "Mã tính năng",
            dataIndex: "featureKey",
            key: "featureKey",
            render(value: string) {
                return <Tag color='blue'>{value}</Tag>;
            },
        },
        {
            title: "Tên tính năng",
            dataIndex: "displayName",
            key: "displayName",
        },
        {
            title: "Mô tả",
            dataIndex: "description",
            key: "description",
            width: 300,
            render(value: string) {
                return (
                    <Tooltip title={value}>
                        <Paragraph ellipsis={{ rows: 2 }}>{value}</Paragraph>
                    </Tooltip>
                );
            },
        },
        {
            title: "Nhóm",
            dataIndex: "group",
            key: "group",
            render(value: string) {
                return <Text code>{value}</Text>;
            },
        },
        {
            title: "Trạng thái",
            dataIndex: "isEnable",
            key: "isEnable",
            render(value: boolean, record: FeatureItemType) {
                return (
                    <Switch
                        checkedChildren='Bật'
                        unCheckedChildren='Tắt'
                        checked={value}
                        onChange={() => handleDetail(record._id, !value)}
                    />
                );
            },
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Table
            size='large'
            dataSource={data?.data?.features || []}
            className='w-full'
            scroll={{ x: "max-content" }}
            columns={columns}
            loading={data.isLoading}
            rowKey={(record) => record?._id}
            pagination={{
                total: data.data?.paginate?.total,
                pageSize: data.data?.paginate?.pageSize,
                current: data.data?.paginate?.page,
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

export default FeatureList;
