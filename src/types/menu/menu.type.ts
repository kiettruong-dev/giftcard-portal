import { type AccountType } from "@contants";
import type { MenuProps } from "antd";

export type MenuItem = Required<MenuProps>["items"][number];
export type SubMenuItem = Omit<
    Required<MenuProps>["items"][number],
    "children"
> & {
    url?: string;
    activeKey: string[];
    label: string;
    icon?: React.ReactNode;
    role: AccountType[];
};

export type MenuItemType = MenuItem & {
    url?: string;
    label: string;
    key: string;
    activeKey: string[];
    children?: SubMenuItem[];
    $ishidden?: boolean;
    icon?: React.ReactNode;
    role: AccountType[];
};

export interface FooterType {
    label?: string;
    icon: string;
    href: string;
    isDisable?: boolean;
}

export interface LanguageMenuType {
    value: string;
    label: string;
    icon?: string;
}
