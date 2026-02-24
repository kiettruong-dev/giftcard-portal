import { API } from "@contants";
import {
    type FeatureListType,
    type AuditLogFilterType,
    type AuditLogListType,
    type FeatureFilterType,
} from "@types";
import { api } from "./config";

const auditLogList = async (
    data: AuditLogFilterType
): Promise<AuditLogListType> => {
    return (await api.get(API.AUDITLOG, { params: data }))?.data?.data;
};
const featureList = async (
    data: FeatureFilterType
): Promise<FeatureListType> => {
    return (await api.get(API.FEATURE, { params: data }))?.data?.data;
};

const featureStatus = async (data: {
    id: string;
    data: { isEnable: boolean; password: string; reason: string };
}) => {
    return (
        await api.patch(
            `${API.FEATURE_STATUS.replace(":id", data.id)}`,
            data.data
        )
    )?.data?.data;
};

export const systemApi = {
    auditLogList,
    featureList,
    featureStatus,
};
