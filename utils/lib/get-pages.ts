import { Data } from "@measured/puck";
import fs from "fs";
import { RootSeoData } from "../types/root-data.type";

// Replace with call to your database
export const getPages = () => {
  const allData: Record<string, RootSeoData> | null = fs.existsSync(
    "database.json"
  )
    ? JSON.parse(fs.readFileSync("database.json", "utf-8"))
    : null;

  console.log(allData);

  return allData ? allData : null;
};
