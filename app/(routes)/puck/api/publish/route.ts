import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import fs from "fs";

export async function POST(request: Request) {
  const payload = await request.json();

  const existingData = JSON.parse(
    fs.existsSync("database.json")
      ? fs.readFileSync("database.json", "utf-8")
      : "{}"
  );

  const updatedData = {
    ...existingData,
    [payload.path]: {
      ...payload.data,
      root: {
        props: {
          ...payload.data.root.props,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          path: payload.path,
        },
      },
    },
  };

  fs.writeFileSync("database.json", JSON.stringify(updatedData));

  revalidatePath(payload.path);

  return NextResponse.json({ status: "ok" });
}
