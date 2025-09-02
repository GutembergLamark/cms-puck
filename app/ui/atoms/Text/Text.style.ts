import styled from "styled-components";
import { ITextFields } from "./Text.types";

export const TextStyle = styled.p<{ align: ITextFields["align"] }>`
  text-align: ${(props) => props.align};
`;
