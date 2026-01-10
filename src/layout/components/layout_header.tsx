// node_modules
import { Avatar, Badge, Button, Divider, Flex, Grid, Popover, Typography } from "antd";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { BsList } from "react-icons/bs";
import { CiLogout } from "react-icons/ci";
import { FaRegBell } from "react-icons/fa";
import { GrDocumentUser } from "react-icons/gr";
import { RiLockPasswordLine } from "react-icons/ri";
import { useLocation, useNavigate } from "react-router-dom";
// components
// hooks
// function
import { useAuth, useGolbal } from "@hooks";
// constants
import { APP_URL, HEADER_HEIGHT, items } from "@contants";
import { LogoIconSmall } from "@assets";
// styled
import { ContainerContent, CsHeader } from "../styled";
import { getActiveKeysByPath } from "@utils";

const { useBreakpoint } = Grid;
const { Text } = Typography;

const LayoutHeader = ({ width }: { width: number }) => {
    // -------------------------- VAR ---------------------------
    const screens = useBreakpoint();
    const { queryOpenMenu, handleOpenMenu, handleHighLight } = useGolbal();
    const { data: isCollapsed } = queryOpenMenu;
    const { t } = useTranslation();
    const { pathname } = useLocation();
    const navigate = useNavigate()
    const { mutationLogout } = useAuth()
    // -------------------------- STATE -------------------------
    const [isScrolled, setIsScrolled] = useState(false);
    const findItem = useMemo(() => {
        const findMenu = items(t)?.find((item) => {
            if (item?.children) {
                return item?.children?.find((children) =>
                    pathname?.includes(children?.url as string)
                );
            }
            return pathname?.includes(item?.url as string);
        });
        return findMenu;
    }, [t, pathname]);
    // -------------------------- QUERY -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleScroll = () => {
        if (window.scrollY > 10) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useLayoutEffect(() => {
        const activeItem = getActiveKeysByPath(pathname, items(t))
        handleHighLight(activeItem ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);
    // -------------------------- RENDER ------------------------
    const contentForSubmenu = (
        <ContainerContent vertical gap={20} style={{ width: "240px" }}>
            <Flex gap={14} className='cursor-pointer' onClick={() => navigate(APP_URL.PROFILE)}>
                <GrDocumentUser size={20} />
                <Text>Thông tin cá nhân</Text>
            </Flex>
            <Divider style={{ margin: 0 }} />
            <Flex gap={14} className='cursor-pointer'>
                <RiLockPasswordLine size={20} />
                <Text>Đổi mật khẩu</Text>
            </Flex>
            <Divider style={{ margin: 0 }} />
            <Flex>
                <Button 
                    type="primary" 
                    icon={<CiLogout size={24} />} 
                    danger
                    size="small"
                    className="w-full"
                    onClick={() => mutationLogout.mutate()}
                    disabled={mutationLogout.isPending}
                    loading={mutationLogout.isPending}
                >
                    Đăng xuất
                </Button>
            </Flex>
        </ContainerContent>
    );

    const contentForNoti = (
        <ContainerContent vertical gap={20} style={{ width: "240px" }}>
            Hello word
        </ContainerContent>
    );
    // -------------------------- MAIN --------------------------
    return (
        <CsHeader
            height={HEADER_HEIGHT}
            width={width}
            padding={20}
            $isScroll={isScrolled}
        >
            <Flex gap={12} align='center'>
                {screens.lg || screens.xl || screens.xxl ? (
                    ""
                ) : (
                    <BsList
                        style={{ color: "#ffbd5a", cursor: "pointer" }}
                        size={35}
                        onClick={() => handleOpenMenu(!isCollapsed)}
                    />
                )}
                <Typography.Title className='m-0 text-primary' level={4}>
                    {findItem?.label}
                </Typography.Title>
            </Flex>
            <Flex align='center' gap={24}>
                <Popover content={contentForNoti} trigger='hover'>
                    <Badge size='small' count={99}>
                        <FaRegBell size={22} />
                    </Badge>
                </Popover>
                <Popover content={contentForSubmenu} trigger='hover'>
                    <Badge dot status='success'>
                        <Avatar
                            size='large'
                            shape='circle'
                            src={LogoIconSmall}
                        />
                    </Badge>
                </Popover>
            </Flex>
        </CsHeader>
    );
};

export default LayoutHeader;
