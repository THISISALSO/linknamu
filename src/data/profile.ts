// 페이지에 표시할 프로필과 링크 목록입니다. 이 파일만 고치면 내용이 바뀝니다.
// 링크의 id 는 클릭 수 집계 키로 쓰이므로, 한 번 정한 뒤에는 바꾸지 않는 것이 좋습니다.

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string; // public/ 기준 경로 또는 next.config.ts 에 허용된 외부 URL
};

export const profile: Profile = {
  name: "최진서",
  bio: "전통을 살릴 영웅",
  image: "/로고 수정수정.png",
};

export const links: LinkItem[] = [
  { id: "instagram", title: "📸 인스타", url: "https://www.instagram.com/ittohan.mag/" },
  { id: "naver-blog", title: "📝 블로그", url: "https://blog.naver.com/gaon456" },
  { id: "youtube", title: "🎬 유튜브", url: "https://www.youtube.com/watch?v=8nxt-JVQ6m4&t=1s" },
];

export function findLink(id: string): LinkItem | undefined {
  return links.find((link) => link.id === id);
}
