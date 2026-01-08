// outsource
import { Col, Input, Row, Select, Tooltip } from "antd";
import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
// components
// hooks
import { useNetworkToken } from "@hooks";
// function
import { useDebounce } from "@utils";
import { type NetworkTokenFilterType } from "@types";
import { Network } from "@components";
// constants
// styled

const NetworkTokenFilter = ({
    placeholder,
    isShowNetwork,
    isShowTokenType,
}: {
    placeholder?: string;
    isShowNetwork?: boolean;
    isShowTokenType?: boolean;
}) => {
    // -------------------------- VAR ---------------------------
    const { queryNetworkTokenFilter, handleChangeFilter, useInfiniteNetwork } =
        useNetworkToken();
    const { data: filter } = queryNetworkTokenFilter;
    const optForStatus = [
        { label: "Tất cả", value: "ALL" },
        { label: "Mainnet", value: true },
        { label: "Testnet", value: false },
    ];
    const {
        data: allNetwork,
        fetchNextPage: fetchNextPageForNetwork,
        hasNextPage: hasNextPageForNetwork,
        isFetchingNextPage: isFetchingNextPageForNetwork,
        isLoading: isLoadingForNetwork,
    } = useInfiniteNetwork();
    // -------------------------- STATE -------------------------
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 500);

    const optNetwork = useMemo(() => {
        return allNetwork?.pages.flatMap((page) =>
            page?.networks.map((item) => ({
                value: item.chainId,
                label: item.chainName,
                logoUrl: item?.logoUrl,
            }))
        );
    }, [allNetwork?.pages]);
    // -------------------------- FUNCTION ----------------------
    const handleChangeSearch = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setQuery(e?.target?.value ?? "");
    };

    const onChangeTestnet = (value: "ALL" | boolean) => {
        const data: NetworkTokenFilterType = {
            ...filter,
            isTestnet: value,
            page: 1,
        };
        handleChangeFilter(data);
    };

    const onChangeNetwork = (value: string) => {
        const data: NetworkTokenFilterType = {
            ...filter,
            chainId: value,
            page: 1,
        };
        handleChangeFilter(data);
    };

    const onScrollForPosition = (event) => {
        const { target } = event;

        if (
            target.scrollTop + target.offsetHeight >=
            target.scrollHeight - 10
        ) {
            if (hasNextPageForNetwork && !isFetchingNextPageForNetwork) {
                fetchNextPageForNetwork();
            }
        }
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
            {isShowNetwork && (
                <Col
                    xl={{ flex: "220px" }}
                    lg={{ flex: "200px" }}
                    md={{ flex: "200px" }}
                    xs={24}
                >
                    <Tooltip title='Network'>
                        <Select
                            placeholder='Tất cả Nework'
                            size='large'
                            options={optNetwork}
                            className='w-full'
                            value={filter?.chainId}
                            loading={isLoadingForNetwork}
                            listHeight={150}
                            onPopupScroll={onScrollForPosition}
                            onChange={onChangeNetwork}
                            optionRender={(option) => (
                                <Network
                                    chainName={option?.data?.label}
                                    logoUrl={option?.data?.logoUrl}
                                    isNotShowTooltip
                                />
                            )}
                            allowClear
                        />
                    </Tooltip>
                </Col>
            )}
            {isShowTokenType && (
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
                            value={filter?.isTestnet}
                            onChange={onChangeTestnet}
                        />
                    </Tooltip>
                </Col>
            )}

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
                    placeholder={placeholder ?? "Enter..."}
                    onChange={handleChangeSearch}
                    allowClear
                />
            </Col>
        </Row>
    );
};
export default NetworkTokenFilter;
