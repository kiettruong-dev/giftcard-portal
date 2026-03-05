import { type CommonFilterType, type PaginationType } from "@contants";
import {
    type SocialType,
    type VoucherStatusType,
} from "./../../contants/enums/type.config";
import { type TokenItemType } from "../network_token/network_token.type";
import { type ChainItemType } from "../global/global.type";

export type VoucherFilterType = CommonFilterType & {
    status?: VoucherStatusType | null;
};

export interface TokenSupportItemType {
    _id: string;
    chain: ChainItemType;
    code: string;
    createdAt: string;
    decimals: number;
    isActive: boolean;
    isTestnet: boolean;
    logoUrl: string;
    minVoucherAmount: number;
    maxVoucherAmount: number;
    symbol: string;
    tokenAddress: string;
    updatedAt: string;
    walletMaxBalance: number;
    walletMinBalance: number;
    [property: string]: any;
}

export interface TokenSupportList {
    paginate: PaginationType;
    tokens: TokenSupportItemType[];
}

export interface FeeItemType {
    _id: string;
    code: string;
    currency: string;
    feePercent: number;
    maxFee: string;
    minFee: string;
    service: string;
    [property: string]: any;
}

export interface VoucherAddType {
    prices: number[];
    token: string;
    chainId: string;
    merchantWallet: string;
}

export interface VoucherCreateResType {
    invoiceId: `0x${string}`;
    tokenAddress: `0x${string}`;
    amount: string;
    expiredAt: number;
    signature: `0x${string}`;
}

export interface VoucherItemType {
    _id: string;
    code: string;
    status: VoucherStatusType;
    price: number;
    token: TokenItemType;
    chain: ChainItemType;
    merchant: {
        _id: string;
        logoUrl: string;
        name: string;
        socialLinks: SocialType[];
    };
    owner: any;
    createdAt: string;
    updatedAt: string;
}

export interface VoucherListType {
    vouchers: VoucherItemType[];
    paginate: PaginationType;
}

export interface VoucherDialogDetailType {
    type: "VOUCHER";
    data: VoucherItemType;
}

export interface VoucherListingItem {
    voucherTokenId: string;
    salePrice: number;
}
