// outsource
import { Col, Input, Row, Select, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
// hooks
import { useDebounce } from "@utils";
import { useMarketplace } from "@hooks";
// constants
import { MARKETPLACE_STATUS, type MarketplaceStatusType } from "@contants";
import { type MarketplaceFilterType } from "@types";

const MarketplaceFilter = () => {
    // -------------------------- VAR ---------------------------
    const { queryFilter, handleChangeFilter } = useMarketplace();
    const { data: filter } = queryFilter;
    const optForStatus = [
        {
            label: "Tất cả",
            value: MARKETPLACE_STATUS.ALL,
        },
        {
            label: "Đang niêm yết",
            value: MARKETPLACE_STATUS.ACTIVE,
        },
        {
            label: "Ngừng niêm yết",
            value: MARKETPLACE_STATUS.INACTIVE,
        },
        {
            label: "Đã bán",
            value: MARKETPLACE_STATUS.SOLD,
        },
        {
            label: "Đang chờ thanh toán",
            value: MARKETPLACE_STATUS.PENDING_PAYMENT,
        },
        {
            label: "Tạm dừng bởi Merchant",
            value: MARKETPLACE_STATUS.PAUSED_BY_MERCHANT,
        },
        {
            label: "Tạm dừng bởi Hệ thống",
            value: MARKETPLACE_STATUS.PAUSED_BY_SYSTEM,
        },
    ];
    // -------------------------- STATE -------------------------
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 500);
    // -------------------------- FUNCTION ----------------------
    const handleChangeSearch = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setQuery(e?.target?.value ?? "");
    };

    const onChangeStatus = (value: MarketplaceStatusType) => {
        const data: MarketplaceFilterType = {
            ...filter,
            status: value,
            page: 1,
        };
        handleChangeFilter(data);
    };

    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        const data = {
            ...filter,
            search: debouncedQuery ? debouncedQuery?.toString() : "",
            page: 1,
        };
        handleChangeFilter(data);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedQuery]);
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32, 24]} justify='end' className='px-22'>
            <Col
                xl={{ flex: "220px" }}
                lg={{ flex: "220px" }}
                md={{ flex: "220px" }}
                xs={24}
            >
                <Tooltip title='Trạng thái'>
                    <Select
                        placeholder='Chọn trạng thái'
                        size='large'
                        options={optForStatus}
                        className='w-full'
                        value={filter?.status}
                        onChange={onChangeStatus}
                    />
                </Tooltip>
            </Col>
            <Col
                xl={{ flex: "350px" }}
                lg={{ flex: "300px" }}
                md={{ flex: "300px" }}
                xs={24}
            >
                <Input
                    size='large'
                    className='w-full'
                    prefix={<FiSearch size={18} />}
                    placeholder='Nhập mệnh giá, code, symbol'
                    onChange={handleChangeSearch}
                    allowClear
                />
            </Col>
        </Row>
    );
};
export default MarketplaceFilter;
