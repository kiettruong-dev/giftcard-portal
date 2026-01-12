// outsource
import { Col, Input, Row, Select, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
// components
// hooks
import { useDebounce } from "@utils";
// function
import { useMerchant } from "@hooks";
// constants
import { ACCOUNT_STATUS, type AccountStatusType } from "@contants";
import { type UserFilterType } from "@types";
// styled

const MerchantFilter = () => {
    // -------------------------- VAR ---------------------------
    const { queryUserFilter, handleChangeFilter } = useMerchant();
    const { data: filter } = queryUserFilter;
    const optForStatus = [
        { label: "Tất cả", value: ACCOUNT_STATUS.ALL },
        { label: "Đã duyệt", value: ACCOUNT_STATUS.APPROVAL },
        { label: "Dừng hoạt động", value: ACCOUNT_STATUS.INACTIVE },
        { label: "Từ chối", value: ACCOUNT_STATUS.REJECTED },
        { label: "Đang chờ duyệt", value: ACCOUNT_STATUS.PENDING },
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

    const onChangeStatus = (value: AccountStatusType | null) => {
        const data: UserFilterType = {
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
                lg={{ flex: "150px" }}
                md={{ flex: "150px" }}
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
                    placeholder="Nhập tên Merchant, Email"
                    onChange={handleChangeSearch}
                    allowClear
                />
            </Col>
        </Row>
    );
};
export default MerchantFilter;
