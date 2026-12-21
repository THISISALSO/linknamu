import type { LinkItem } from "@/data/profile";

// 라우트 핸들러(/go/[id])로 가는 링크라서 next/link 대신 일반 <a> 를 씁니다.
export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-neutral-200 bg-white px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
    >
      {link.title}
    </a>
  );
}
