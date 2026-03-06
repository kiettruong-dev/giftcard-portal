import { type LanguageMenuType, type MenuItemType } from "@types";
import { MdOutlineToken, MdOutlineAccountBalance } from "react-icons/md";
import { SiBasicattentiontoken } from "react-icons/si";
import { BiNetworkChart } from "react-icons/bi";
import { IoWalletOutline } from "react-icons/io5";
import { LuSettings2, LuUsers } from "react-icons/lu";
import { GrMoney, GrSystem } from "react-icons/gr";
import { LiaConnectdevelop, LiaGiftsSolid } from "react-icons/lia";
import { AiOutlineAudit } from "react-icons/ai";
import { ACCOUNT_TYPE, APP_URL } from "..";
import { GoGift } from "react-icons/go";

export const items: (t: (key: string) => string) => MenuItemType[] = (t) => [
    {
        key: "1",
        label: t("Người dùng"),
        icon: <LuUsers size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["1"],
        url: APP_URL.USER_LIST,
    },
    {
        key: "2",
        label: t("Merchant"),
        icon: <LiaConnectdevelop size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["2"],
        url: APP_URL.MERCHANT_LIST,
    },
    {
        key: "3",
        label: t("Network & Token"),
        icon: <MdOutlineToken size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["3"],
        children: [
            {
                url: APP_URL.MANAGER_NETWORK,
                activeKey: ["3.1"],
                label: t("Quản lý Network"),
                icon: <BiNetworkChart size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
            {
                url: APP_URL.MANAGER_TOKEN,
                activeKey: ["3.2"],
                label: t("Quản lý Token"),
                icon: <SiBasicattentiontoken size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
        ],
    },
    {
        key: "4",
        label: t("Quản lý số dư"),
        icon: <MdOutlineAccountBalance size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["4"],
        children: [
            {
                url: APP_URL.BALANCE_ONCHAIN,
                activeKey: ["4.1"],
                label: t("Số dư On-Chain"),
                icon: <IoWalletOutline size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
            {
                url: APP_URL.BALANCE_BANK,
                activeKey: ["4.2"],
                label: t("Số dư ngân hàng"),
                icon: <MdOutlineAccountBalance size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
        ],
    },
    {
        key: "5",
        label: t("Hệ thống"),
        icon: <GrSystem size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["5"],
        children: [
            {
                url: APP_URL.AUDIT_LOG,
                activeKey: ["5.1"],
                label: t("Audit Log"),
                icon: <AiOutlineAudit size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
            {
                url: APP_URL.FEATURE_LIST,
                activeKey: ["5.2"],
                label: t("Tính năng"),
                icon: <LuSettings2 size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
        ],
    },
    {
        key: "6",
        label: t("Quản lý phí"),
        icon: <GrMoney size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["6"],
        url: APP_URL.FEE_LIST,
    },

    {
        key: "7",
        label: t("Voucher"),
        icon: <GoGift size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["7"],
        children: [
            {
                url: APP_URL.VOUCHER_LIST,
                activeKey: ["7.1"],
                label: t("Quản lý Voucher"),
                icon: <GoGift size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
            {
                url: APP_URL.MARKETPLACE_LIST,
                activeKey: ["7.2"],
                label: t("Marketplace"),
                icon: <LiaGiftsSolid size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
        ],
    },
];

export const LANGUAGE: Record<string, LanguageMenuType> = {
    vi: {
        value: "vi",
        label: "Vietnamese",
    },
    en: {
        value: "en",
        label: "English",
    },
};
