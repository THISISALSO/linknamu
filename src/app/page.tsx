import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

// wireframe.png 구성: 위쪽에 원형 프로필 사진 → 이름 → 한 줄 소개, 그 아래 링크 카드를 세로로 나열
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-7 py-16 sm:px-8 sm:py-24">
      <Profile profile={profile} />

      <ul className="mt-12 flex w-full flex-col gap-4 sm:gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
