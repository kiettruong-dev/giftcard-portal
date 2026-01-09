// outsource
import { Flex, Menu, Tooltip } from "antd";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
// components
// hooks
import { useGolbal } from "@hooks";
// utils
// contexts
// constants
import { items } from "@contants";
import { type SubMenuItem } from "@types";
// styles
import { useGetToken } from "@utils";
import { CsMenu } from "../../styled";

const LayoutSiderMenu = ({ isMobile }: { isMobile?: boolean }) => {
    // -------------------------- VAR ---------------------------
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { queryHighLight, queryOpenMenu } = useGolbal();
    const { data: highLight } = queryHighLight;
    const { data: isCollapsed } = queryOpenMenu;
    const { type } = useGetToken();
    // -------------------------- HOOKS -------------------------
    // -------------------------- MENU --------------------------
    const menuItems = items(t);
    const filterMenu = menuItems.filter((menu) => {
        return menu.role.some((r) => JSON.parse(JSON.stringify(type))?.includes(r));
    });
    // -------------------------- FUNCTIONS ---------------------
    const handleClick = (url: string | undefined) => {
        if (url) {
            navigate(url, { replace: true });
        }
    };
    // -------------------------- MAIN --------------------------
    return (
        <CsMenu
            selectedKeys={highLight}
            className='custom-menu'
            mode='inline'
            _internalDisableMenuItemTitleTooltip
        >
            {filterMenu.map((el) => {
                const key = el?.key;
                const icon = el?.icon;

                const Title = (
                    <Flex
                        align='center'
                        gap={12}
                        justify={isMobile || !isCollapsed ? "start" : "center"}
                        style={{
                            height: "100%",
                            width: "100%",
                            fontSize: "16px",
                        }}
                    >
                        <Flex align='center' gap={10}>
                            {icon}
                            {(isMobile || !isCollapsed) && el?.label}
                        </Flex>
                    </Flex>
                );

                if (el.children) {
                    return (
                        <Menu.SubMenu key={key} title={Title}>
                            {el.children.map((it: SubMenuItem) => {
                                const subKey = it?.activeKey?.find(Boolean);
                                return (
                                    <Menu.Item
                                        key={subKey}
                                        onClick={() => handleClick(it?.url)}
                                    >
                                        <Flex
                                            align='center'
                                            gap={12}
                                            justify='start'
                                            style={{
                                                height: "100%",
                                                width: "100%",
                                                fontSize: "16px",
                                            }}
                                        >
                                            {it?.icon || "-"}
                                            {!isCollapsed ? (
                                                <Tooltip
                                                    title={it?.label}
                                                    placement='right'
                                                >
                                                    <span className='text-ellipsis'>
                                                        {it?.label}
                                                    </span>
                                                </Tooltip>
                                            ) : (
                                                <span className='text-ellipsis'>
                                                    {it?.label}
                                                </span>
                                            )}
                                        </Flex>
                                    </Menu.Item>
                                );
                            })}
                        </Menu.SubMenu>
                    );
                }

                return (
                    <Menu.Item
                        key={key}
                        onClick={() => handleClick(el.url ?? "")}
                    >
                        {Title}
                    </Menu.Item>
                );
            })}
        </CsMenu>
    );
};

export default LayoutSiderMenu;
