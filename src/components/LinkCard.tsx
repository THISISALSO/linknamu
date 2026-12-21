import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count: number;
  /** 카드를 눌러 새 탭으로 열 때 (클릭 수는 /go/[id] 가 서버에서 올립니다) */
  onOpen: () => void;
};

// 라우트 핸들러(/go/[id])로 가는 링크라서 next/link 대신 일반 <a> 를 씁니다.
// 왼쪽·오른쪽을 같은 너비로 두어 제목은 가운데, 클릭 수는 오른쪽 끝에 놓입니다.
export default function LinkCard({ link, count, onOpen }: Props) {
  return (
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onOpen}
      onAuxClick={(e) => {
        if (e.button === 1) onOpen(); // 마우스 가운데 버튼으로 연 경우
      }}
      className="grid w-full grid-cols-[3.5rem_1fr_3.5rem] items-center rounded-2xl border border-white/70 bg-white/45 px-4 py-[18px] text-[15px] font-semibold shadow-[0_6px_24px_-10px_rgba(160,90,50,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_10px_28px_-10px_rgba(160,90,50,0.32)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9825a] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span aria-hidden />
      <span className="text-center">{link.title}</span>
      <span className="text-right text-xs font-medium text-[#a08a7c] tabular-nums">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
