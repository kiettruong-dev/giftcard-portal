// outsource
import { Col, Input, Row, Select, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
// components
// hooks
import { useUser } from "@hooks";
// function
import { type UserBankFilterType } from "@types";
import { useDebounce } from "@utils";
// constants
import { ACCOUNT_STATUS, type AccountStatusType } from "@contants";
// styled

const UserBankFilter = () => {
    // -------------------------- VAR ---------------------------
    const { queryUserBankFilter, handleChangeBankFilter } = useUser();
    const { data: filter } = queryUserBankFilter;
    const optForStatus = [
        { label: "Tất cả", value: "ALL" },
        { label: "Đang hoạt động", value: ACCOUNT_STATUS.ACTIVE },
        { label: "Ngừng hoạt động", value: ACCOUNT_STATUS.INACTIVE },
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

    const onChangeStatus = (value: AccountStatusType) => {
        const data: UserBankFilterType = {
            ...filter,
            status: value,
            page: 1,
        };
        handleChangeBankFilter(data);
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        const data = {
            ...filter,
            search: debouncedQuery ? debouncedQuery?.toString() : "",
            page: 1,
        };
        handleChangeBankFilter(data);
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
                    <Tooltip title='Testnet'>
                        <Select
                            placeholder='Testnet'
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
                    placeholder="Nhập số tài khoản, tên chủ tài khoản, tên ngân hàng"
                    onChange={handleChangeSearch}
                    allowClear
                />
            </Col>
        </Row>
    );
};
export default UserBankFilter;
