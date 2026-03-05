import styled from "styled-components";

export const ContainerImg = styled.div<{background: string}>`
    width: 200px;
    height:100px;
    border-radius: 14px;
    position: relative;
    background: url(${({background}) => background});
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center center;
`

export const ContainerPrice = styled.div<{colorText: string}>`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 26px;
    font-weight: bold;
    color: ${({colorText}) => colorText};
`

export const ContainerFooter = styled.div<{colorText: string}>`
    position: absolute;
    width: 100%;
    bottom: 8px;
    .ant-typography {
        color: ${({colorText}) => colorText};
        font-size: 10px;
    }
`

export const ContainerHeader = styled.div<{colorText: string}>`
    position: absolute;
    width: 100%;
    height: 100%;
    top: 8px;
    left: 12px;
    .ant-typography {
        color: ${({colorText}) => colorText};
        font-size: 12px;
    }
`