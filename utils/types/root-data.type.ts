import { Data } from "@measured/puck";

export interface RootSeoData extends Data {
  root: {
    props: {
      title: string;
      description: string;
    };
  };
}
