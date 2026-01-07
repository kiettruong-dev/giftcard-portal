
import { type LanguageMenuType, type MenuItemType } from '@types';
import { MdOutlineToken } from "react-icons/md";
import { SiBasicattentiontoken } from "react-icons/si";
import { BiNetworkChart } from "react-icons/bi";
import { ACCOUNT_TYPE, APP_URL } from "..";

export const items: (t: (key: string) => string) => MenuItemType[] = (t) => [
    {
        key: "1",
        label: t("Network & Token"),
        icon: <MdOutlineToken size={22} />,
        role: [ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.ADMIN_ROOT],
        activeKey: ["1"],
        children: [
            {
                url: APP_URL.MANAGER_NETWORK,
                activeKey: ["10.1"],
                label: t("Quản lý Network"),
                icon: <BiNetworkChart size={22} />,
                role: [ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.ADMIN_ROOT],
            },
            {
                url: APP_URL.MANAGER_TOKEN,
                activeKey: ["10.2"],
                label: t("Quản lý Token"),
                icon: <SiBasicattentiontoken size={22} />,
                role: [ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.ADMIN_ROOT],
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