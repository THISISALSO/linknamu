import { findLink } from "@/data/profile";
import { incrementClick } from "@/lib/mongodb";

// 링크 카드 클릭 → 클릭 수 +1 → 실제 링크로 이동.
// profile.ts 에 등록된 id 만 허용하므로 임의 주소로의 리다이렉트(open redirect)는 불가능합니다.
export async function GET(_req: Request, ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  const link = findLink(id);

  if (!link) {
    return new Response("링크를 찾을 수 없습니다.", { status: 404 });
  }

  try {
    await incrementClick(link.id);
  } catch (error) {
    // 집계에 실패해도 방문자는 목적지로 보냅니다.
    console.error("클릭 수 저장 실패:", error);
  }

  return Response.redirect(link.url, 302);
}
