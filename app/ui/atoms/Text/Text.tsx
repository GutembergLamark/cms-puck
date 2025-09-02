import { TextStyle } from "./Text.style";
import { TextProps } from "./Text.types";

export function Text({ fields }: TextProps) {
  return <TextStyle align={fields.align}>{fields.text}</TextStyle>;
}
