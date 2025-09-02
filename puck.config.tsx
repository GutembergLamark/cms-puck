import type { Config } from "@measured/puck";
import {
  ATOMS_COMPONENTS,
  ORGANISM_COMPONENTS,
} from "./utils/consts/puck-components.const";

type Props = {
  HeadingBlock: { title: string };
  Text: { text: string; align: "left" | "center" | "right" };
};

export const config: Config<any> = {
  root: {
    fields: {
      title: {
        type: "text",
        label: "Título da página",
      },
      description: {
        type: "textarea",
        label: "Descrição da página",
      },
    },
  },
  categories: {
    Typography: {
      title: "Typography",
      components: ["Text"],
    },
  },
  components: {
    ...ATOMS_COMPONENTS,
    ...ORGANISM_COMPONENTS,
  },
};

export default config;
