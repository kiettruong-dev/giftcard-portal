import { API } from "@contants"
import { type NetworkTokenFilterType, type NetworkListType, type TokenListType } from "@types"
import { api } from "./config"

// -------------------------- NETWORK ---------------------------
const networkAdd = async (data: FormData) => {
    return (await api.post(API.NETWORK_ADD, data, { headers: { 'Content-Type': 'multipart/form-data' } }))?.data
}

const networkList = async (data: NetworkTokenFilterType):Promise<NetworkListType> => {
    return (await api.get(API.NETWORK_LIST, { params: data}))?.data?.data
}

const networkEdit = async (data: { id: string, info: FormData}) => {
    return (await api.patch(API.NETWORK_EDIT.replace(":id", data.id), data?.info, { headers: { 'Content-Type': 'multipart/form-data' } }))?.data?.data
}
// -------------------------- TOKEN ---------------------------
const tokenAdd = async (data: FormData) => {
    return (await api.post(API.TOKEN_ADD, data, { headers: { 'Content-Type': 'multipart/form-data' } }))?.data
}

const tokenEdit = async (data: { id: string, info: FormData}) => {
    return (await api.patch(API.TOKEN_EDIT.replace(":id", data.id), data?.info, { headers: { 'Content-Type': 'multipart/form-data' } }))?.data?.data
}

const tokenList = async (data: NetworkTokenFilterType):Promise<TokenListType> => {
    return (await api.get(API.TOKEN_LIST, { params: data}))?.data?.data
}

const rpcAdd = async (data: {id: string, info: { url: string, priority: number }}) => {
    return (await api.post(API.RPC_ADD.replace(":id", data?.id), data?.info))?.data
}

const rpcUpdate = async (data: {id: string, rpcs: string, info: { url: string, priority: number, isActive: boolean }}) => {
    return (await api.patch(API.RPC_EDIT.replace(":id", data?.id).replace(":rpcId", data?.rpcs), data?.info))?.data
}

const rpcDelete = async (data: {id: string,  rpcs: string}) => {
    return (await api.delete(API.RPC_DELETE.replace(":id", data?.id).replace(":rpcId", data?.rpcs)))?.data
}
// -------------------------- RPC ---------------------------

export const networkTokenApi = {
    networkAdd,
    networkList,
    networkEdit,
    tokenAdd,
    tokenEdit,
    tokenList,
    rpcAdd,
    rpcUpdate,
    rpcDelete
}