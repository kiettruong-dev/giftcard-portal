// outsource
import { Col, Input, Row, Select, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
// components
// hooks
import { useDebounce } from "@utils";
// function
import { useUser } from "@hooks";
// constants
import { type UserFilterType } from "@types";
import { ACCOUNT_METHOD, ACCOUNT_STATUS, KYC_STATUS, type AccountMethodType, type AccountStatusType, type KycStatusType } from "@contants";
// styled

const UserFilter = () => {
    // -------------------------- VAR ---------------------------
    const { queryUserFilter, handleChangeFilter } = useUser();
    const { data: filter } = queryUserFilter;
    const optForStatus = [
        { label: "Tất cả", value: ACCOUNT_STATUS.ALL },
        { label: "Đang hoạt động", value: ACCOUNT_STATUS.ACTIVE },
        { label: "Ngừng hoạt động", value: ACCOUNT_STATUS.INACTIVE },
        { label: "Chờ xác nhận", value: ACCOUNT_STATUS.PENDING_VERIFICATION },
    ];
    const optForMethod = [
        { label: "Tất cả", value: ACCOUNT_METHOD.ALL },
        { label: "Thủ công", value: ACCOUNT_METHOD.MANUAL },
        { label: "Google", value: ACCOUNT_METHOD.GOOGLE },
    ];

    const optForKyc = [
        { label: "Tất cả", value: KYC_STATUS.ALL },
        { label: "Đã xác thực", value: KYC_STATUS.VERIFIED },
        { label: "Đang chờ duyệt", value: KYC_STATUS.PENDING },
        { label: "Từ chối", value: KYC_STATUS.REJECTED },
        { label: "Chưa xác thực", value: KYC_STATUS.NOT_SUBMITTED },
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
    const onChangeTestnet = (value: AccountStatusType | null) => {
        const data: UserFilterType = {
            ...filter,
            status: value,
            page: 1,
        };
        handleChangeFilter(data);
    };

    const onChangeMethod = (value: AccountMethodType | null) => {
        const data: UserFilterType = {
            ...filter,
            method: value,
            page: 1,
        };
        handleChangeFilter(data);
    };

    const onChangeKyc = (value: KycStatusType | null) => {
        const data: UserFilterType = {
            ...filter,
            kycStatus: value,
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
                        onChange={onChangeTestnet}
                    />
                </Tooltip>
            </Col>
            <Col
                xl={{ flex: "220px" }}
                lg={{ flex: "150px" }}
                md={{ flex: "150px" }}
                xs={24}
            >
                <Tooltip title='Trạng thái KYC'>
                    <Select
                        placeholder='Chọn trạng thái KYC'
                        size='large'
                        options={optForKyc}
                        className='w-full'
                        value={filter?.kycStatus}
                        onChange={onChangeKyc}
                    />
                </Tooltip>
            </Col>
            <Col
                xl={{ flex: "220px" }}
                lg={{ flex: "150px" }}
                md={{ flex: "150px" }}
                xs={24}
            >
                <Tooltip title='Hình thức tài khoản'>
                    <Select
                        placeholder='Chọn hình thức tài khoản'
                        size='large'
                        options={optForMethod}
                        className='w-full'
                        value={filter?.method}
                        onChange={onChangeMethod}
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
                    placeholder="Nhập tên người dùng, email"
                    onChange={handleChangeSearch}
                    allowClear
                />
            </Col>
        </Row>
    );
};
export default UserFilter;
