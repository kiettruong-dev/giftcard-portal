import { API } from "@contants"
import { type NetworkTokenFilterType, type NetworkListType } from "@types"
import { api } from "./config"

const networkAdd = async (data: FormData) => {
    return (await api.post(API.NETWORK_ADD, data, { headers: { 'Content-Type': 'multipart/form-data' } }))?.data
}

const networkList = async (data: NetworkTokenFilterType):Promise<NetworkListType> => {
    return (await api.get(API.NETWORK_LIST, { params: data}))?.data?.data
}

export const networkTokenApi = {
    networkAdd,
    networkList
}