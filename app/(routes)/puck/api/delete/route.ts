import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import fs from "fs";

export async function DELETE(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const path = searchParams.get("path");

  const existingData = JSON.parse(
    fs.existsSync("database.json")
      ? fs.readFileSync("database.json", "utf-8")
      : "{}"
  );

  delete existingData[path];

  const updatedData = {
    ...existingData,
  };

  fs.writeFileSync("database.json", JSON.stringify(updatedData));

  revalidatePath(path);

  return NextResponse.json({ status: "ok" });
}
