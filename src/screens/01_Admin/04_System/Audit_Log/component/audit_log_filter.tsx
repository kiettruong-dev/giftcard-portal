// outsource
import { Col, Input, Row, DatePicker } from "antd";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
// components
// hooks
import { useDebounce } from "@utils";
// function
import { useSystem } from "@hooks";
import dayjs from "dayjs";
// constants
// styled

const { RangePicker } = DatePicker

const AuditLogFilter = () => {
    // -------------------------- VAR ---------------------------
    const { queryAuditFilter, handleChangeFilter } = useSystem();
    const { data: filter } = queryAuditFilter;
    // -------------------------- STATE -------------------------
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 500);
    // -------------------------- FUNCTION ----------------------
    const handleChangeSearch = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setQuery(e?.target?.value ?? "");
    };

    const onRangeChange = (dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) => {
        const dateTo = dates?.length ? dayjs(dates[0]).format("YYYY-MM-DD") : null
        const dateFrom = dates?.length ? dayjs(dates[1]).format("YYYY-MM-DD") : null
        const data = {
            ...filter,
            dateTo,
            dateFrom,
            page: 1,
        };
        handleChangeFilter(data);
    }

    const disabledDate = (current: dayjs.Dayjs | null) => {
        return current ? current >= dayjs().add(1, 'day').startOf('day') : false
      }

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
        <Row gutter={[32, 24]} justify='space-between' className='px-22'>
            <Col
                xl={{ flex: "350px" }}
                lg={{ flex: "350px" }}
                md={{ flex: "350px" }}
                xs={24}
            >
                <RangePicker
                    className='w-full'
                    size='large'
                    disabledDate={disabledDate}
                    format='DD/MM/YYYY'
                    onChange={onRangeChange}
                    placeholder={['Ngày bắt đầu', 'Ngày kết thúc']}
                    allowClear
                />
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
                    placeholder="Nhập IP, Mã người thực hiện,..."
                    onChange={handleChangeSearch}
                    allowClear
                />
            </Col>
        </Row>
    );
};
export default AuditLogFilter;
