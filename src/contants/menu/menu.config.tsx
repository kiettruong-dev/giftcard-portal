
import { type LanguageMenuType, type MenuItemType } from '@types';
import { MdOutlineToken , MdOutlineAccountBalance } from "react-icons/md";
import { SiBasicattentiontoken } from "react-icons/si";
import { BiNetworkChart } from "react-icons/bi";
import { IoWalletOutline } from "react-icons/io5";
import { LuUsers } from "react-icons/lu";
import { ACCOUNT_TYPE, APP_URL } from "..";

export const items: (t: (key: string) => string) => MenuItemType[] = (t) => [
    {
        key: "1",
        label: t("Người dùng"),
        icon: <LuUsers size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["1"],
        url: APP_URL.USER_LIST
    },
    {
        key: "2",
        label: t("Network & Token"),
        icon: <MdOutlineToken size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["2"],
        children: [
            {
                url: APP_URL.MANAGER_NETWORK,
                activeKey: ["2.1"],
                label: t("Quản lý Network"),
                icon: <BiNetworkChart size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
            {
                url: APP_URL.MANAGER_TOKEN,
                activeKey: ["2.2"],
                label: t("Quản lý Token"),
                icon: <SiBasicattentiontoken size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
        ],
    },
    {
        key: "3",
        label: t("Quản lý số dư"),
        icon: <MdOutlineAccountBalance size={22} />,
        role: [ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["3"],
        children: [
            {
                url: APP_URL.BALANCE_ONCHAIN,
                activeKey: ["3.1"],
                label: t("Số dư On-Chain"),
                icon: <IoWalletOutline size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
            {
                url: APP_URL.BALANCE_BANK,
                activeKey: ["3.2"],
                label: t("Số dư ngân hàng"),
                icon: <MdOutlineAccountBalance size={22} />,
                role: [ACCOUNT_TYPE.ADMIN_ROOT],
            },
        ],
    },
];

export const LANGUAGE:Record<string, LanguageMenuType> = { 
    vi: {
        value: "vi",
        label: "Vietnamese"
    },
    en: {
        value: "en",
        label: "English"
    }
}