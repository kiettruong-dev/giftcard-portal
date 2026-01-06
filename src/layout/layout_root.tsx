// node_modules
import { focusManager } from '@tanstack/react-query'
import { Grid, Layout } from 'antd'
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
// components
import LayoutDrawer from './components/layout_drawer'
import LayoutHeader from './components/layout_header'
import LayoutSider from './components/layout_sider'
import LayoutMeta from './components/layout_meta'
// hooks
import { useGolbal } from '@hooks'
// utils
// contexts
// constants
import { HEADER_HEIGHT, MENU_FULL_WIDTH, MENU_LESS_WIDTH } from '@contants'
// styles
import { Container, ContainerBody, ContainerBodyItem, CssLayout } from './styled'

const { Content } = Layout
const { useBreakpoint } = Grid

const LayoutRoot = () => {
  // -------------------------- VAR ---------------------------
  const screens = useBreakpoint()
  const { queryOpenMenu } = useGolbal()
  const { data:isCollapsed } = queryOpenMenu
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    focusManager.setFocused(false)
  }, [])
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <CssLayout>
      <LayoutMeta />
      {screens.lg || screens.xl || screens.xxl ? <LayoutSider /> : <LayoutDrawer />}
      <Content style={{ width: '100%' }}>
        <Container width={isCollapsed ? MENU_LESS_WIDTH : MENU_FULL_WIDTH}>
          <LayoutHeader width={isCollapsed ? MENU_LESS_WIDTH : MENU_FULL_WIDTH} />
          <ContainerBody height={HEADER_HEIGHT} width={isCollapsed ? MENU_LESS_WIDTH : MENU_FULL_WIDTH}>
            <ContainerBodyItem width={isCollapsed ? MENU_LESS_WIDTH : MENU_FULL_WIDTH}>
              <Outlet />
            </ContainerBodyItem>
          </ContainerBody>
        </Container>
      </Content>
    </CssLayout>
  )
}

export default LayoutRoot
