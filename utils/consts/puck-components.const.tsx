import { ComponentConfig } from "@measured/puck";
import { Text } from "../../app/ui/atoms";
import { Grid } from "../../app/ui/organism";

type GenericProps = Record<string, any>;

export const ATOMS_COMPONENTS: Record<string, ComponentConfig<GenericProps>> = {
  Text: {
    fields: {
      text: { type: "text" },
      align: {
        type: "select",
        options: [
          { value: "left", label: "Left" },
          { value: "center", label: "Center" },
          { value: "right", label: "Right" },
        ],
      },
    },
    defaultProps: {
      text: "Default Text",
      align: "left",
    },
    render: ({ text, align }) => {
      return <Text fields={{ text, align }} />;
    },
  },
};

export const ORGANISM_COMPONENTS: Record<
  string,
  ComponentConfig<GenericProps>
> = {
  Grid: {
    fields: {
      columns: { type: "number" },
      rows: { type: "number" },
    },
    defaultProps: {
      columns: 3,
      rows: 3,
    },
    render: ({ columns, rows }) => {
      return <Grid />;
    },
  },
};
