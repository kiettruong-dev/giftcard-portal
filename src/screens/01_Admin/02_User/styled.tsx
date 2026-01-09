import { Flex } from "antd";
import styled from "styled-components";

export const ContainerCard = styled(Flex).attrs({ vertical: true, gap: 24})`
    border-radius: 24px;
    overflow: hidden;
    background: white;
    box-shadow: rgba(0, 0, 0, 0.09) 0px 3px 12px;    
    padding: 1rem 1.5rem;
    height: 100%;
`