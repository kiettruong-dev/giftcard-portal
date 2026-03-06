import { type CommonFilterType, type PaginationType } from "@contants";
import { type MarketplaceStatusType } from "./../../contants/enums/type.config";
import { type TokenItemType } from "../network_token/network_token.type";
import { type ChainItemType } from "../global/global.type";

export type MarketplaceFilterType = CommonFilterType & {
    status?: MarketplaceStatusType | null;
};

export interface MarketplaceItemType {
    _id: string;
    voucherToken: {
        _id: string;
        code: string;
        token: TokenItemType;
        chain: ChainItemType;
        price: number;
    };
    status: MarketplaceStatusType;
    salePrice: number;
    merchant: {
        _id: string;
        logoUrl: string;
        name: string;
    };

    voucherTokenId: string;
    createdAt: string;
    updatedAt: string;
}

export interface MarketplaceListType {
    items: MarketplaceItemType[];
    paginate: PaginationType;
}

export interface MarketplaceDialogDetailType {
    type: "MARKETPLACE";
    data: MarketplaceItemType;
}
