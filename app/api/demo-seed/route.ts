import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "Use `npm run seed` to load demo data into Prisma DB." });
}
