import { Col, Flex, Layout, Menu, Row } from 'antd'
import styled from 'styled-components'
import { HEADER_HEIGHT } from '@contants'

export const CssLayout = styled(Layout)`
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  min-height: 100vh;
`

export const Container = styled(Row).attrs({ gutter: [0, 12] })<{ width: number }>`
  position: relative;
  left: ${({ width }) => width}px;
  width: ${({ width }) => `calc(100vw - ${width}px)`};
  height: auto;
  min-height: 100vh;
  @media screen and (max-width: 768px) {
    position: static;
    width: 100vw;
  }
`
export const ContainerBody = styled(Col).attrs({ span: 24 })<{ height: number; width: number }>`
  margin-top: ${({ height }) => `calc(${height}px + 40px)`};
  padding: 0rem 1rem 2rem 0rem;

  @media screen and (max-width: 768px) {
    padding: 0rem 1rem 2rem 1rem;
  }
`
export const ContainerBodyItem = styled.div<{ width: number }>`
  width: 100%;
  min-height: 100%;
  margin-left: 20px;
  transition: all 0.5s;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: ${({ width }) => `calc(100vw - ${width + 50}px )`};
  @media screen and (max-width: 768px) {
    width: calc(100vw - 30px);
    max-width: 100vw;
    margin: 0;
  }
`
export const ContainerLogo = styled(Row)<{ width: number; widthMobile?: number }>`
  height: ${HEADER_HEIGHT}px;
  width: ${({ width }) => `${width}px`};
  left: 0;
  position: fixed;
  padding: 0 16px 16px;
  background: black;
  @media screen and (max-width: 768px) {
    width: ${({ widthMobile }) => `${widthMobile}px`};
  }
`
export const ContainerSlider = styled.div`
  width: 100%;
  height: 100vh;
  position: absolute;
  @media screen and (max-width: 768px) {
    padding-right: 0px;
    width: calc(100% - 16px);
    margin-top: 16px;
  }
`

export const CsHeader = styled(Flex)<{ height?: number; width: number; padding?: number, $isScroll:boolean }>`
  height: ${({ height }) => (height ? `${height}px` : '100px')};
  width: ${({ width }) => `calc(100vw - ${width + 50}px )`};
  padding: ${({$isScroll}) => $isScroll ? '30px 20px 20px' : '20px'} ;
  z-index: 10;
  display: flex;
  border-radius: ${({ $isScroll }) => $isScroll ? '0 0 20px 20px' : '20px'};
  align-items: center;
  position: fixed;
  justify-content: space-between;
  box-shadow: ${({ $isScroll }) =>
    $isScroll
      ? 'rgba(0, 0, 0, 0.24) 0px 3px 20px, rgba(255, 255, 255, 0.25) 0px 1px 0px inset'
      : 'rgba(0, 0, 0, 0.24) 0px 3px 20px'};

  margin: ${({ $isScroll }) => $isScroll ? '0px 10px 10px 20px' : '10px 20px'};
  transition: all 0.5s;
  background: #fff;

  @media screen and (max-width: 768px) {
    width: calc(100vw - 20px);
    margin: 10px;
    padding: ${({ padding }) => `0px ${padding ? padding + 8 : 16}px 0px ${padding ? padding + 8 : 16}px`};
  }
  @media screen and (max-width: 426px) {
    height: 50px;
    padding: 5px;
  }
`
export const SubContainerSlider = styled(Flex)`
  height: calc(100% - 20px);
  margin: 10px;
  border-radius: 20px;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 20px;
  position: relative;
  background: #fff;
  transition: all 0.5s;
`
export const CsButtonCollapse = styled(Flex)`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 100%;
  width: 32px;
  height: 32px;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 20px;
  background: #fff;
  position: absolute;
  top: 100px;
  right: -15px;
`

export const CsMenu = styled(Menu)`
  scrollbar-width: none;
  overflow-y: auto;
  border: none;
  max-height: calc(100vh - 64px);
  padding: 10px 15px 10px 10px;
  height: 100%;
  width: 100% !important;
  background: white;
  border-radius: 0 0 20px 20px;
  transition: all 0.5s;
  margin-top: 16px;
`

export const ContainerContent = styled(Flex)`
    width: 220px;
    padding: 8px;
`;