import { type CommonFilterType } from "@contants";

export interface NetworkTokenDialogAddType {
    type: "NETWOKR" | "TOKEN"
}

export type NetworkTokenFilterType = CommonFilterType

export interface NetworkAddType {
    chainId: string;
    chainName: string;
    explorerUrl: string;
    isTestnet: boolean;
    logo: string;
    paymentContractAddress: string;
    rpc: string;
    rpcScan: string;
    startBlock: string;
    nativeBalanceThreshold: number,
    symbol: string
}

export interface NetworkItemType extends NetworkAddType {
    _id?: string;
    code?: string;
    createdAt?: string;
    isActive?: boolean;
    updatedAt?: string;
    lastScannedBlock?: number;
}

export interface NetworkListType {
    networks: NetworkItemType[];
    paginate: {
        page: number;
        pageSize: number;
        total: number;
    };
}