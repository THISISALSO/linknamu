# 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스입니다. (자세한 내용은 `PRD.md`)

## 시작하기

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 내용 수정

프로필(이름, 소개, 사진)과 링크 목록은 `src/data/profile.ts` 에서 고칩니다.
프로필 사진은 `public/` 에 넣고 `image` 경로를 바꾸세요.

## 클릭 수 집계 (MongoDB Atlas)

링크 카드는 `/go/<링크 id>` 로 연결되고, 이 경로가 클릭 수를 1 올린 뒤 실제 주소로 이동시킵니다.
프로젝트 루트에 `.env.local` 을 만들고 아래 값을 넣으세요 (커밋 금지, `.gitignore` 에 포함됨).

```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/
# 선택: 기본값 linknamu
MONGODB_DB=linknamu
```

`MONGODB_URI` 가 없어도 페이지와 링크 이동은 정상 동작하며, 클릭 수만 저장되지 않습니다.
집계 결과는 `clicks` 컬렉션에 `{ _id: 링크 id, count, lastClickedAt }` 형태로 쌓입니다.

## 배포

Vercel 에 배포할 때는 프로젝트 설정의 Environment Variables 에 `MONGODB_URI` 를 등록하세요.
