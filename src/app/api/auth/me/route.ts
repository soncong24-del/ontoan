import { NextResponse } from "next/server";
import { adminEnvStatus, isConfiguredAdmin } from "@/lib/server/admin-role";
import { getCurrentUser, toPublic } from "@/lib/server/session";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentUser();
    return NextResponse.json(
      {
        user: user ? toPublic(user) : null,
        ...adminEnvStatus(user?.username),
        soncongMatches: isConfiguredAdmin("soncong"),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("session read failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ user: null });
  }
}
