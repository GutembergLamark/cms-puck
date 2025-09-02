export interface TextProps {
  fields: ITextFields;
}

export interface ITextFields {
  text: string;
  align: "left" | "center" | "right";
}
