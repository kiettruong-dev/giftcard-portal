// outsource
import { Col, Input, Row, Select, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
// components
// hooks
import { useDebounce } from "@utils";
// function
import { useVoucher } from "@hooks";
// constants
import {
    VOUCHER_STATUS,
    type VoucherStatusType
} from "@contants";
import { type VoucherFilterType } from "@types";
// styled

const VoucherFilter = () => {
    // -------------------------- VAR ---------------------------
    const { queryVocuherFilter, handleChangeFilter } = useVoucher();
    const { data: filter } = queryVocuherFilter;
    const optForStatus = [
        { label: "Tất cả", value: VOUCHER_STATUS.ALL },
        { label: "Khả dụng", value: VOUCHER_STATUS.CREATED },
        { label: "Chờ kích hoạt", value: VOUCHER_STATUS.PENDING },
        { label: "Đang niêm yết", value: VOUCHER_STATUS.LISTED },
        { label: "Hết hạn", value: VOUCHER_STATUS.EXPIRED },
        { label: "Đã chuyển nhượng", value: VOUCHER_STATUS.TRANSFERRED },
        { label: "Đã đổi token", value: VOUCHER_STATUS.REDEEMED_TOKEN },
        { label: "Đã đổi voucher", value: VOUCHER_STATUS.REDEEMED_URBOX },
        { label: "Đã quy đổi ", value: VOUCHER_STATUS.CASHED_OUT },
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

    const onChangeStatus = (value: VoucherStatusType) => {
        const data: VoucherFilterType = {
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
export default VoucherFilter;
