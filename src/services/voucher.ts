import { API } from "@contants";
import {
    type VoucherFilterType,
    type VoucherListType,
    type VoucherListingItem,
} from "@types";
import { api } from "./config";

const voucherList = async (
    data: VoucherFilterType
): Promise<VoucherListType> => {
    return (await api.get(API.VOUCHER_LIST, { params: data }))?.data?.data;
};

const voucherListing = async (data: { items: VoucherListingItem[] }) => {
    return (await api.post(API.VOUCHER_LISTING, data))?.data?.data;
};

export const voucherApi = {
    voucherList,
    voucherListing,
};
