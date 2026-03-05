/* eslint-disable no-console */
import { MAX_DECIMAL, MAX_NUMBER_DECIMALS } from "@contants";
import { type TokenPriceListType, type MenuItemType } from "@types";
import { message } from "antd";
import BigNumber from "bignumber.js";

export const useTruncate = (
    text: string | undefined | null,
    start = 6,
    end = 6
) => {
    if (!text) return null;
    const fistLetter = text?.slice(0, start);
    const endLetter = text?.slice(text?.length - end, text?.length);
    return `${fistLetter}...${endLetter}`;
};

export const formatNumber = (value: string | number, min = 2, max = 2) => {
    if (new BigNumber(value).isNaN()) return "0";
    return Number(
        new BigNumber(value).decimalPlaces(max, 1).toString()
    ).toLocaleString("en", {
        minimumFractionDigits: min,
        maximumFractionDigits: max,
    });
};

export const formatterInputNumber = (value: string | undefined) => {
    if (!value) return "";
    const parts = value.toString().split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
};

export const parserInputNumber = (value: string | undefined, decimals = 3) => {
    if (!value) return "";
    return new BigNumber(value.replace(/,/g, ""))
        .decimalPlaces(decimals, 1)
        ?.toString();
};

export const addTokenToWallet = async ({
    tokenAddress,
    tokenSymbol,
    tokenDecimals,
}: {
    tokenAddress: string;
    tokenSymbol: string;
    tokenDecimals: number;
}) => {
    if ((window as any).ethereum && (window as any).ethereum.isMetaMask) {
        try {
            const wasAdded = await (window as any).ethereum.request({
                method: "wallet_watchAsset",
                params: {
                    type: "ERC20",
                    options: {
                        address: tokenAddress,
                        symbol: tokenSymbol,
                        decimals: tokenDecimals,
                    },
                },
            });

            if (wasAdded) {
                console.log("Token successfully added to MetaMask!");
            } else {
                console.log("Token addition was rejected.");
            }
        } catch (error) {
            console.error("Error adding token to MetaMask:", error);
        }
    } else {
        console.log("MetaMask is not available. Please install MetaMask!");
    }
};

export const getDecimal = (value: string | number) => {
    if (!value || new BigNumber(value).isNaN()) {
        return 0;
    }
    const parse = value?.toString().split(".");
    if (parse[1]) {
        const decimal = parse[1]?.length;
        return decimal > MAX_NUMBER_DECIMALS ? MAX_NUMBER_DECIMALS : decimal;
    }
    return 0;
};

export const getPrecision = (decimal: number) => {
    if (!decimal) return 0;
    if (decimal > 0 && decimal < MAX_DECIMAL) return decimal;
    return MAX_DECIMAL;
};

export const handleCoppy = (copyText: string | undefined, alert?: string) => {
    if (copyText) {
        if (navigator.clipboard && navigator.permissions) {
            navigator.clipboard.writeText(copyText).then(() => {
                if (alert) {
                    message.success(alert);
                }
            });
        } else if (document.queryCommandSupported("copy")) {
            const ele = document.createElement("textarea");
            ele.value = copyText;
            document.body.appendChild(ele);
            ele.select();
            document.execCommand("copy");
            document.body.removeChild(ele);
            if (alert) {
                message.success(alert);
            }
        }
    }
};

export const findLabelByUrl = (menus: any, pathname: any) => {
    for (const menu of menus) {
        if (menu.url === pathname) {
            return menu.label;
        } else if (menu.children) {
            const childLabel: any = findLabelByUrl(menu.children, pathname);
            if (childLabel) {
                return childLabel;
            }
        }
    }
    return null;
};

export function generatePassword(
    length: number = 12,
    options: {
        lowercase?: boolean;
        uppercase?: boolean;
        numbers?: boolean;
        symbols?: boolean;
    } = {
        lowercase: true,
        uppercase: true,
        numbers: true,
        symbols: true,
    }
): string {
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+[]{}|;:,.<>?";

    let charset = "";
    if (options.lowercase) charset += lowercaseChars;
    if (options.uppercase) charset += uppercaseChars;
    if (options.numbers) charset += numberChars;
    if (options.symbols) charset += symbolChars;

    if (!charset) {
        throw new Error("No character sets selected for password generation.");
    }

    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    return password;
}

export const getActiveKeysByPath = (
    pathname: string,
    menu: MenuItemType[]
): string[] => {
    for (const item of menu) {
        if (item.children?.length) {
            const child = item.children.find((sub) =>
                pathname.startsWith(sub.url as string)
            );

            if (child?.activeKey?.length) {
                return [...(item.activeKey ?? []), ...child.activeKey];
            }
        }
        if (
            item.url &&
            pathname.startsWith(item.url as string) &&
            item.activeKey?.length
        ) {
            return item.activeKey;
        }
    }

    return [];
};
export const getTokenPrice = (
    prices: TokenPriceListType | undefined,
    coinFrom: string
) => {
    const lp = `${coinFrom}VNDC`;
    if (!prices || !coinFrom) return 0;
    const price = prices[lp];
    return price?.bid ?? 0;
};

export const converPrice = (
    tokenPrices: TokenPriceListType | undefined,
    amount: string | number | undefined,
    coinFrom: string
) => {
    if (!amount || !coinFrom || !tokenPrices) return 0;
    if (coinFrom === "VNDC") return Number(amount);
    const price = getTokenPrice(tokenPrices, coinFrom);
    return Number(amount) * price;
};
