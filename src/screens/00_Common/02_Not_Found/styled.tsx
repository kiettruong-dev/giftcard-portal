import { Flex, Row } from "antd";
import styled from "styled-components";

export const ContainerPage = styled(Row).attrs({ justify:"center", align:"middle" })`
    width: 100vw;
    min-height: 100vh;
    height: 100%;
`;

export const ContainerBody = styled(Flex)`
    width: 100%;
    height: auto;
    border: 1px solid red;
`;
