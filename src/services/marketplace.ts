import { API } from "@contants";
import {
    type MarketplaceFilterType,
    type MarketplaceListType,
} from "@types";
import { api } from "./config";

const getItems = async (
    params: MarketplaceFilterType
): Promise<MarketplaceListType> => {
    return (await api.get(API.MARKETPLACE_ITEMS, { params }))?.data?.data;
};

export const marketplaceApi = {
    getItems,
};
