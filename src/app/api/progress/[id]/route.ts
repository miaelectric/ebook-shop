import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { getBook } from "@/data/books";
import { userIdFromToken } from "@/lib/auth";
import { getProgress, progressEnabled, saveProgress } from "@/lib/progress";

// 로그인한 회원의 '읽던 위치' 조회·저장. /api/progress/<책 id>
// 401: 로그인 안 함, 404: 바로 읽기 책이 아님, 503: 저장소(Redis)가 아직 연결 안 됨

async function context(req: NextRequest, id: string) {
  const book = getBook(id);
  if (!book?.readable) return { error: Response.json({ error: "not_found" }, { status: 404 }) };
  const userId = userIdFromToken(await getToken({ req }));
  if (!userId) return { error: Response.json({ error: "unauthorized" }, { status: 401 }) };
  if (!progressEnabled()) return { error: Response.json({ error: "storage_unavailable" }, { status: 503 }) };
  return { userId };
}

export async function GET(req: NextRequest, ctx: RouteContext<"/api/progress/[id]">) {
  const { id } = await ctx.params;
  const c = await context(req, id);
  if (c.error) return c.error;
  const progress = await getProgress(c.userId, id);
  return Response.json({ progress }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function PUT(req: NextRequest, ctx: RouteContext<"/api/progress/[id]">) {
  const { id } = await ctx.params;
  const c = await context(req, id);
  if (c.error) return c.error;

  const body = await req.json().catch(() => null);
  const para = body?.para;
  if (!Number.isInteger(para) || para < 0 || para > 100_000) {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const progress = { para, updatedAt: Date.now() };
  await saveProgress(c.userId, id, progress);
  return Response.json({ progress });
}

// 창을 닫을 때 navigator.sendBeacon은 POST만 보낼 수 있어서 같은 처리로 받는다
export const POST = PUT;
