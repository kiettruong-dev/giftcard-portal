import styled, { css } from "styled-components";

export const ContainerTag = styled.div<{
    variant: "text" | "button";
    color: string;
    $background?: string;
    weight?: number | string;
    $width?: string;
}>`
    color: ${({ color }) => color};
    font-weight: ${({ weight }) => weight || 600};
    font-size: 18px;
    width: ${({ $width }) => $width || "fit-content"};
    ${(props) =>
        props.variant === "button" &&
        css`
            height: 32px;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0px 16px;
            background: ${props?.$background};
            border-radius: 4px;
            color: ${props?.color};
        `}
`;
