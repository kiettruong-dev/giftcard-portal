// outsource
import { Button, Drawer, Image, Row } from 'antd'
import { useNavigate } from 'react-router-dom'
// components
import LayoutSiderMenu from './components/layout_sider_menu'
// hooks
import { useAuth, useGolbal } from '@hooks'
// utils
// contexts
// constants
import { Logo } from '@assets'
import { MENU_FULL_WIDTH } from '@contants'
// styles
const LayoutDrawer = () => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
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
    <Drawer
      open={isCollapsed}
      onClose={() => handleOpenMenu(!isCollapsed)}
      closeIcon={false}
      className='custom-drawer'
      width={MENU_FULL_WIDTH}
      title={
        <Row justify='center' align='middle'>
          <Image onClick={() => navigate('/')} alt='logo' src={Logo} preview={false} width="100%" height="auto" />
        </Row>
      }
    >
      <LayoutSiderMenu isMobile />
      <Button onClick={handleClick} style={{ width: '100%', marginBottom: '30px' }}>
        Đăng xuất
      </Button>
    </Drawer>
  )
}

export default LayoutDrawer
