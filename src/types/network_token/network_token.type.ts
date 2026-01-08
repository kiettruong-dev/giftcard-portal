import { type PaginationType, type CommonFilterType } from "@contants";

export interface NetworkTokenDialogAddType {
    type: "NETWOKR" | "TOKEN"
}

export type NetworkTokenFilterType = CommonFilterType & {
    chainId?: string | null,
    isTestnet?: "ALL" | boolean | null,
}

export interface NetworkAddType {
    chainId: string;
    chainName: string;
    explorerUrl: string;
    isTestnet: boolean;
    logo: string;
    paymentContractAddress: string;
    rpcs: {
        url: string,
        priority: number
    }[];
    rpcScan: string;
    startBlock: number;
    nativeBalanceThreshold: number,
    symbol: string
}

export type NetworkEditType = Partial<NetworkAddType> & {
    isActive?: boolean,
    lastScannedBlock?: string
}

export interface RpcItemType {
    _id: string;
    chainId: string;
    failCount: number;
    isActive: boolean;
    lastError: string;
    lastFailAt: null;
    priority: number;
    url: string;
    [property: string]: any;
}

export interface NetworkItemType extends Omit<NetworkAddType, "logo" | "rpcs" > {
    _id: string;
    code?: string;
    createdAt?: string;
    isActive?: boolean;
    updatedAt?: string;
    lastScannedBlock?: number;
    logoUrl?:string
    rpcs: RpcItemType[]
}

export interface NetworkListType {
    networks: NetworkItemType[];
    paginate: PaginationType;
}

export interface TokenAddType  {
    chainId: string;
    decimals: number;
    isTestnet: boolean;
    logo: string;
    symbol: string;
    tokenAddress: string;
}

export interface TokenItemType extends Omit<TokenAddType, "logo">  {
    _id: string;
    chain: NetworkItemType,
    code: string,
    createdAt: string,
    isActive: boolean,
    updatedAt: string,
    logoUrl?:string
}

export interface TokenListType {
    pagination: PaginationType;
    tokens: TokenItemType[];
}