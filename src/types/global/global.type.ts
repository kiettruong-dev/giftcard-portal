export interface ChainFeature {
    name: string;
}

export interface Explorer {
    name: string;
    url: string;
    standard: string;
    icon?: string;
}

export interface NativeCurrency {
    name: string;
    symbol: string;
    decimals: number;
}

export interface Ens {
    registry: string;
}

export interface BlockchainNetwork {
    name: string;
    chain: string;
    icon?: string;
    rpc: string[];
    features?: ChainFeature[];
    faucets?: string[];
    nativeCurrency: NativeCurrency;
    infoURL: string;
    shortName: string;
    chainId: number;
    networkId: number;
    slip44?: number;
    ens?: Ens;
    explorers?: Explorer[];
}

export interface TokenPriceItemType {
    bid: number;
    ask: number;
    time: number;
}

export interface TokenPriceListType {
    [property: string]: TokenPriceItemType;
}

export interface ChainItemType {
    _id: string;
    chainId: string;
    chainName: string;
    code: string;
    explorerUrl: string;
    logoUrl: string;
    symbol: string;
    paymentContractAddress: string;
}
