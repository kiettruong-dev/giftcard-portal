 
// outsource
import { Col, Input, Row } from "antd";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
// components
// hooks
import { useNetworkToken } from "@hooks";
// function
import { useDebounce } from "@utils";
// constants
// styled

const NetworkTokenFilter = ({ placeholder} : {placeholder?:string}) => {
    // -------------------------- VAR ---------------------------
    const { queryNetworkTokenFilter, handleChangeFilter } = useNetworkToken();
    const { data: filter } = queryNetworkTokenFilter;
    // -------------------------- STATE -------------------------
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 500);
    // -------------------------- FUNCTION ----------------------
    const handleChangeSearch = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setQuery(e?.target?.value ?? "");
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        const data = {
            ...filter,
            search: debouncedQuery ? debouncedQuery?.toString() : "",
            page: 1
        }
        handleChangeFilter(data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedQuery])
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[0, 24]} justify='end' className='px-22'>
            <Col flex='auto'>
                <Row justify='end' gutter={[24, 24]}>
                    <Col
                        xl={{ flex: "350px" }}
                        lg={{ flex: "350px" }}
                        md={{ flex: "300px" }}
                        xs={24}
                    >
                        <Input
                            size='large'
                            className='w-full custom-radius-input'
                            prefix={<FiSearch size={18} />}
                            placeholder={placeholder ?? "Enter..."}
                            onChange={handleChangeSearch}
                            allowClear
                        />
                    </Col>
                </Row>
            </Col>
        </Row>
    );
};
export default NetworkTokenFilter;
