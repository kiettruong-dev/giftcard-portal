import { LoginBackground } from "@assets";
import { Col, Row, Flex } from "antd";
import styled from "styled-components";

export const ContainerPage = styled(Row).attrs({ justify:"center", align:"middle" })`
    width: 100vw;
    min-height: 100vh;
    height: 100%;
    background: url(${LoginBackground});
    background-size: cover;
    background-repeat: no-repeat;
    background-position: bottom center;
`;

export const ContainerForm = styled(Flex).attrs({justify:"center", align:"center", vertical: true, gap: 24})`
    border-radius: 24px;
    overflow: hidden;
    padding: 2rem 3rem 3rem 3rem;
    backdrop-filter: blur(20px);
    background: white;
    box-shadow: rgba(17, 17, 26, 0.1) 0px 1px 0px, rgba(17, 17, 26, 0.1) 0px 8px 24px, rgba(17, 17, 26, 0.1) 0px 16px 48px;    
    @media screen and (max-width: 576px) {
        padding: 1rem;
    }
`

export const CsCol = styled(Col)<{$isShowBg?: boolean}>`
    background: ${({ $isShowBg }) => $isShowBg ? "white" : "transparent" };
    height: 100vh;
    .container-item {
        height: calc(100vh - 128px);
    }
    @media screen and (max-width:768px) {
        padding: 2rem;
        height: auto ;
    }
    @media screen and (max-width:576px) {
        padding: 2rem 1rem;
        height: auto;
        .container-item {
            height: 100%;
            min-height: 0;
            padding-bottom: 2rem;
        }
    }
`
