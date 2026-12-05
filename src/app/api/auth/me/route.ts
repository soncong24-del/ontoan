import { NextResponse } from "next/server";
import { adminEnvStatus } from "@/lib/server/admin-role";
import { getCurrentUser, toPublic } from "@/lib/server/session";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentUser();
    const status = adminEnvStatus(user?.username);
    return NextResponse.json(
      { user: user ? toPublic(user) : null, ...status },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("session read failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ user: null });
  }
}
