import { Flex } from "antd";
import styled from "styled-components";

export const ContainerCard = styled(Flex).attrs({ vertical: true, gap:24})`
    background: white;
    border-radius: 24px;
    overflow: hidden;
    padding: 2rem 1rem;
    box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
`