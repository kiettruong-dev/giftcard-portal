import { EXCHANGE_URL } from "@contants";
import { type TokenPriceListType } from "@types";
import axios from "axios";

const tokenPrice = async (): Promise<TokenPriceListType> => {
    return (await axios.get(EXCHANGE_URL))?.data;
};

export const globalApi = {
    tokenPrice,
};
