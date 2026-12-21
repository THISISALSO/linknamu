import { connection } from "next/server";
import { links } from "@/data/profile";
import { getClickCounts } from "@/lib/mongodb";

// 모든 링크의 현재 클릭 수를 { [링크 id]: 숫자 } 형태로 한 번에 돌려줍니다.
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고, 요청이 올 때마다 DB 에서 새로 읽습니다.
  await connection();

  try {
    const counts = await getClickCounts(links.map((link) => link.id));
    return Response.json(counts, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json(
      { error: "클릭 수를 불러오지 못했습니다." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
