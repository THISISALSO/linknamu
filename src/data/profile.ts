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
  image: string; // public/ 기준 경로
};

// TODO: 아래는 보여 주기용 더미 값입니다. 실제 이름·소개·사진·주소로 바꿔 주세요.
export const profile: Profile = {
  name: "최진서",
  bio: "전통을 살릴 영웅",
  image: "/profile.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://example.com/" },
];

export function findLink(id: string): LinkItem | undefined {
  return links.find((link) => link.id === id);
}
