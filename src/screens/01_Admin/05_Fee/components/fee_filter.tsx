// outsource
import { Col, Row, Select } from "antd";
// components
import { Service } from "@components";
// hooks
import { useFee } from "@hooks";
// function
// constants
import { SERVICE, type ServiceType, TOKEN } from "@contants";
// styled

const FeeFilter = () => {
    // -------------------------- VAR ---------------------------
    const { handleChangeFilter, queryFeeFilter } = useFee();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const optionsService = Object.keys(SERVICE).map((key) => ({
        label: <Service status={key as ServiceType} useColor={false} />,
        value: key,
    }));
    const optionsToken = Object.keys(TOKEN).map((key) => ({
        label: key,
        value: key,
    }));
    // -------------------------- MAIN --------------------------
    return (
        <Row gutter={[32, 24]} justify='end' className='px-22'>
            <Col
                xl={{ flex: "220px" }}
                lg={{ flex: "150px" }}
                md={{ flex: "150px" }}
                xs={24}
            >
                <Select
                    className='w-full'
                    options={optionsService}
                    placeholder='Chọn chức năng'
                    allowClear
                    onChange={(value) =>
                        handleChangeFilter({
                            ...queryFeeFilter.data,
                            service: value,
                            page: 1,
                        })
                    }
                />
            </Col>
            <Col
                xl={{ flex: "220px" }}
                lg={{ flex: "150px" }}
                md={{ flex: "150px" }}
                xs={24}
            >
                <Select
                    className='w-full'
                    options={optionsToken}
                    placeholder='Chọn token'
                    allowClear
                    onChange={(value) =>
                        handleChangeFilter({
                            ...queryFeeFilter.data,
                            currency: value,
                            page: 1,
                        })
                    }
                />
            </Col>
        </Row>
    );
};

export default FeeFilter;
