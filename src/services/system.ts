import { API } from "@contants"
import { type AuditLogFilterType, type AuditLogListType } from "@types"
import { api } from "./config"


const auditLogList = async (data: AuditLogFilterType):Promise<AuditLogListType> => {
    return (await api.get(API.AUDITLOG, { params: data}))?.data?.data
}

export const systemApi = {
    auditLogList
}