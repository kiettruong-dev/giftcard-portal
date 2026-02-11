import {
    type FeeListType,
    type FeeFilterType,
    type FeeAddType,
    type DetailFeeType,
} from "src/types/fee/fee.type";
import { api } from "./config";
import { API } from "@contants";

const feeList = async (data: FeeFilterType): Promise<FeeListType> => {
    return (await api.get(API.FEE, { params: data }))?.data?.data;
};

const feeDetail = async (id: string): Promise<DetailFeeType> => {
    return (await api.get(`${API.FEE_DETAIL.replace(":id", id)}`))?.data?.data;
};

const feeAdd = async (data: FeeAddType) => {
    return await api.post(API.FEE, data);
};
export const apiFee = {
    feeList,
    feeDetail,
    feeAdd,
};
