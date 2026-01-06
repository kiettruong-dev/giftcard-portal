export interface ChainFeature {
    name: string;
};
  
export interface Explorer {
    name: string;
    url: string;
    standard: string;
    icon?: string;
};
  
export interface NativeCurrency {
    name: string;
    symbol: string;
    decimals: number;
};
  
export interface Ens {
    registry: string;
};
  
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
};
  