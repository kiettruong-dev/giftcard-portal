import { API, type AccountStatusType, type CommonFilterType } from "@contants"
import { type UserChangeStatusHistoryListType, type UserBankFilterType, type UserBankHistoryListType, type UserBankListType, type UserFilterType, type UserItemType, type UserListItem } from "@types"
import { api } from "./config"

const userList = async (data: UserFilterType):Promise<UserListItem> => {
    return (await api.get(API.USER_LIST, { params: data}))?.data?.data
}

const userDetail = async (id: string):Promise<UserItemType> => {
    return (await api.get(API.USER_DETAIL.replace(":id", id)))?.data?.data
}

const userChangeStatus = async (data: { id: string, status: AccountStatusType }) => {
    return (await api.patch(API.USER_UPDATE_STATUS.replace(":id", data?.id), {status: data?.status}))?.data?.data
}

const userBankList = async (data: { id: string, params: UserBankFilterType}):Promise<UserBankListType> => {
    return (await api.get(API.USER_BANK_LIST.replace(":id",data?.id), {params: data?.params}))?.data?.data
}

const userBankHistoryList = async (data: { id: string, params: CommonFilterType}):Promise<UserBankHistoryListType> => {
    return (await api.get(API.USER_BANK_HISTORY_LIST.replace(":id", data?.id), { params: data?.params}))?.data?.data
}

const userChangeStatusHistory = async (data: { id: string, params: CommonFilterType, type: string}):Promise<UserChangeStatusHistoryListType> => {
    if(data.type === "USER") {
        return (await api.get(API.USER_CHANGE_STATUS.replace(":entityId", data?.id), { params: data?.params}))?.data?.data
    } else {
        return (await api.get(API.MERCHANT_CHANGE_STATUS.replace(":entityId", data?.id), { params: data?.params}))?.data?.data
    }
    
}

const userBankStatusHistory = async (data: { id: string, params: CommonFilterType }):Promise<UserChangeStatusHistoryListType> => {
    return (await api.get(API.USER_BANK_HISTORY_STATUS.replace(":entityId", data?.id), { params: data?.params}))?.data?.data
}

export const userApi = {
    userList,
    userDetail,
    userChangeStatus,
    userBankList,
    userBankHistoryList,
    userChangeStatusHistory,
    userBankStatusHistory
}