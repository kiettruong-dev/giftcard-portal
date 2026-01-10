import { API, type AccountStatusType } from "@contants"
import { type UserItemType, type UserFilterType, type UserListItem } from "@types"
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

export const userApi = {
    userList,
    userDetail,
    userChangeStatus
}