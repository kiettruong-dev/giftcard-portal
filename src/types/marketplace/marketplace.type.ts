import { type CommonFilterType, type PaginationType } from "@contants";
import { type VoucherStatusType } from "./../../contants/enums/type.config";
import { type TokenItemType } from "../network_token/network_token.type";
import { type ChainItemType } from "../global/global.type";

export type MarketplaceFilterType = CommonFilterType & {
    status?: VoucherStatusType | null;
};

export interface MarketplaceItemType {
    _id: string;
    code: string;
    status: VoucherStatusType;
    price: number;
    salePrice: number;
    token: TokenItemType;
    chain: ChainItemType;
    merchant: {
        _id: string;
        logoUrl: string;
        name: string;
    };
    seller: {
        _id: string;
        email: string;
    };
    voucherTokenId: string;
    createdAt: string;
    updatedAt: string;
    [property: string]: any;
}

export interface MarketplaceListType {
    items: MarketplaceItemType[];
    paginate: PaginationType;
}

export interface MarketplaceDialogDetailType {
    type: "MARKETPLACE";
    data: MarketplaceItemType;
}
