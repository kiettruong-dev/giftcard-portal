// node_modules
import { Button, Flex, Grid, Image, Layout } from 'antd'
import { MdKeyboardDoubleArrowLeft, MdOutlineKeyboardDoubleArrowRight } from 'react-icons/md'
// components
import LayoutSiderMenu from './components/layout_sider_menu'
// hooks
import { useGolbal, useAuth } from '@hooks'
// utils
// contexts
// constants
import { Logo, LogoIcon } from '@assets'
import { MENU_FULL_WIDTH, MENU_LESS_WIDTH } from '@contants'
// styles
import { ContainerSlider, CsButtonCollapse, SubContainerSlider } from '../styled'


const { useBreakpoint } = Grid
const LayoutSider = () => {
  // -------------------------- VAR ---------------------------
  const screens = useBreakpoint()
  const { queryOpenMenu, handleOpenMenu } = useGolbal()
  const { mutationLogout } = useAuth()
  const { data: isCollapsed } = queryOpenMenu
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleClick = () => {
    mutationLogout.mutate()
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Layout.Sider
      trigger={null}
      collapsible
      collapsed={isCollapsed}
      collapsedWidth={screens.xs ? 0 : MENU_LESS_WIDTH}
      width={MENU_FULL_WIDTH}
      style={{ position: 'fixed', paddingRight: '16px', transition: 'all 0.5s' }}
    >
      <ContainerSlider>
        <SubContainerSlider vertical justify='center' align='center'>
          <Flex justify='center' align='center' style={{ marginTop: '10px' }}>
            <Image preview={false} width={isCollapsed ? 60 : 220} height="auto" src={isCollapsed ?  LogoIcon : Logo} />
          </Flex>
          <CsButtonCollapse>
            {!isCollapsed ? (
              <MdKeyboardDoubleArrowLeft
                style={{ color: '#d4380d', cursor: 'pointer' }}
                size={35}
                onClick={() => handleOpenMenu(!isCollapsed)}
              />
            ) : (
              <MdOutlineKeyboardDoubleArrowRight
                style={{ color: '#d4380d', cursor: 'pointer' }}
                size={35}
                onClick={() => handleOpenMenu(!isCollapsed)}
              />
            )}
          </CsButtonCollapse>
          <LayoutSiderMenu />
          <Button size='large' onClick={handleClick} style={{ width: '90%', marginBottom: '30px' }}>
            Đăng xuất
          </Button>
        </SubContainerSlider>
      </ContainerSlider>
    </Layout.Sider>
  )
}

export default LayoutSider
