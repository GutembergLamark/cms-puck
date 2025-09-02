import fs from "fs";
import { RootSeoData } from "../types/root-data.type";

export const getPage = (path: string) => {
  const allData: Record<string, RootSeoData> | null = fs.existsSync(
    "database.json"
  )
    ? JSON.parse(fs.readFileSync("database.json", "utf-8"))
    : null;

  return allData ? allData[path] : null;
};
