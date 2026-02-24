// outsource
// components
// hooks
// function
// constants

import { GROUP_FEATURE } from "@contants";
import { useSystem } from "@hooks";
import { Col, Row, Select } from "antd";

// styled
const FeatureFilter = () => {
    // -------------------------- VAR ---------------------------
    const { handleChangeFeatureFilter, queryFeatureFilter } = useSystem();
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const optionsGroup = Object.keys(GROUP_FEATURE).map((key) => ({
        label: GROUP_FEATURE[key as keyof typeof GROUP_FEATURE],
        value: key,
    }));

    const optionsStatus = [
        {
            label: "Bật",
            value: true,
        },
        {
            label: "Tắt",
            value: false,
        },
    ];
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
                    options={optionsGroup}
                    placeholder='Chọn nhóm chức năng'
                    allowClear
                    onChange={(value) =>
                        handleChangeFeatureFilter({
                            ...queryFeatureFilter.data,
                            group: value,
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
                    options={optionsStatus}
                    placeholder='Chọn trạng thái'
                    allowClear
                    onChange={(value) =>
                        handleChangeFeatureFilter({
                            ...queryFeatureFilter.data,
                            status: value,
                            page: 1,
                        })
                    }
                />
            </Col>
        </Row>
    );
};

export default FeatureFilter;
