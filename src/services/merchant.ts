import { API, type AccountStatusType } from "@contants"
import { type MerchantListType, type MerchantFilterType, type MerchantItemType } from "@types"
import { api } from "./config"

const merchantList = async (data: MerchantFilterType):Promise<MerchantListType> => {
    return (await api.get(API.MERCHANT_LIST, { params: data}))?.data?.data
}

const merchantDetail = async (id: string):Promise<MerchantItemType> => {
    return (await api.get(API.MERCHANT_DETAIL.replace(":id", id)))?.data?.data
}

const merchantChangeStatus = async (data: { id: string, info: { status: AccountStatusType, reason: string} }) => {
    return (await api.patch(API.MERCHANT_UPDATE.replace(":id", data?.id), data?.info))?.data?.data
}

export const merchantApi = {
    merchantList,
    merchantDetail,
    merchantChangeStatus
}