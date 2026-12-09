# 제주웨딩박람회 랜딩 페이지 (jejuwedding.app)

Next.js 16 랜딩 페이지와 `/admin` 관리자 페이지입니다. 데이터는 Postgres(Prisma Postgres)와 Vercel Blob에 저장하고 Vercel에 배포합니다.

## 페이지

| 페이지 | 주소 |
| --- | --- |
| 제주웨딩박람회 (사이트 전체) | `/` |
| 관리자 | `/admin` |

예전 허니문박람회 주소(`/daegu`, `/ulsan`, `/pohang`, `/schedule`)와 `/jeju`는 `/`로 영구 이동(308)합니다. 예전 지역으로 들어온 신청은 신청 명단에 그대로 남아 있고 지역 필터에서 "(이전 허니문박람회)"로 고를 수 있습니다.

## 관리자에서 바꿀 수 있는 것

| 메뉴 | 내용 |
| --- | --- |
| 신청 명단 | 참가신청 목록 검색, 상태(신규/연락완료/방문완료/취소), 메모, 삭제, CSV 다운로드, 번호 차단(차단된 번호의 신청은 저장되지 않음) |
| 박람회 정보 | 상단 로고 글자, 첫 화면 문구·제목, 박람회 날짜·운영 시간 |
| 메인 이미지 · 후기 | 첫 화면 사진, 후기 슬라이드 (후기가 하나 이상 있을 때만 페이지에 보입니다) |
| 한정 인원 · 잔여석 | "N팀 한정", 잔여석 |
| 허니문 리조트 | 허니문 섹션의 여행지별 리조트 이름·특전·사진, 순서 변경 |
| 오시는 길 · 지도 | 장소명, 주소, 문의 전화, 운영시간, 안내 문구, 지도 검색어, 네이버/TMAP 링크 |
| 신청폼 옵션 | 결혼 예정 시기, 방문 희망일 선택지 |
| 상단 신청 알림 | 알림 띠 표시 여부, 문구 목록 수정, 랜덤 생성 |

저장하면 사이트에 바로 반영되고, 검색 제목·설명·FAQ의 날짜와 장소도 함께 바뀝니다. 혜택·사은품·웨딩홀 목록 같은 고정 문구는 `app/_content.ts`에서 고칩니다.

## jejuwedding.app 도메인 연결

1. **Vercel → Project → Settings → Domains**에서 `jejuwedding.app`과 `www.jejuwedding.app`을 추가하고, `www`는 `jejuwedding.app`으로 리디렉션하도록 고릅니다.
2. 도메인을 산 곳의 DNS에 Vercel이 안내하는 레코드를 넣습니다 (보통 `@` A `76.76.21.21`, `www` CNAME `cname.vercel-dns.com`). `.app`은 HTTPS만 열리는데, 인증서는 Vercel이 자동으로 발급합니다.
3. 예전 `*.vercel.app` 주소도 `jejuwedding.app`으로 리디렉션해 두면 같은 페이지가 두 주소로 색인되지 않습니다 (Domains에서 해당 도메인 Edit → Redirect to).
4. 환경변수 `NEXT_PUBLIC_SITE_URL=https://jejuwedding.app`을 넣고 **다시 배포**합니다. canonical, sitemap, RSS, 공유 이미지 주소가 새 도메인으로 바뀝니다.
5. 검색·광고 도구에 새 도메인을 등록합니다.
   - 네이버 서치어드바이저: 사이트 추가 → HTML 태그 인증 코드를 `app/layout.tsx`의 `naver-site-verification` 목록에 넣고 배포 → 소유 확인 → `https://jejuwedding.app/sitemap.xml`, `https://jejuwedding.app/rss.xml` 제출
   - Google Search Console: 도메인 속성으로 추가(DNS TXT 인증) → sitemap 제출
   - 메타 비즈니스: 도메인 인증 코드가 새로 나오면 `facebook-domain-verification` 값을 바꿉니다. 신청 완료 주소가 `/?rsvp=done`으로 바뀌었으니 URL 기반 맞춤 전환도 이 주소로 고칩니다.
   - Resend로 알림 메일을 보낸다면 새 도메인을 인증하고 `NOTIFY_FROM`을 그 도메인 주소로 바꿀 수 있습니다.

## 로컬 저장 모드 (DB 없이)

`DATABASE_URL`이 비어 있으면 자동으로 이 컴퓨터의 파일에 저장합니다.

- 관리자에서 수정한 내용: `data/site-content.json`
- 업로드한 사진: `data/uploads/` (주소는 `/uploads/...`)
- 신청 명단: `data/reservations.json` (개인정보라 git에 올라가지 않음)

`npm run dev`나 `npm run start`로 한 컴퓨터에서 돌릴 때만 동작합니다. **Vercel에서는 파일을 저장할 수 없으므로** 배포 전에 아래 저장소 연결을 하세요. 로컬에 저장한 내용은 자동으로 옮겨지지 않습니다.

## 처음 설정하기

1. **DB 연결**: Vercel → Project → Storage → **Prisma Postgres**를 만들고 이 프로젝트에 연결합니다. `DATABASE_URL`이 자동으로 들어갑니다. 테이블은 첫 접속 때 자동으로 만들어집니다.
2. **사진 저장소 연결**: Vercel → Storage → **Blob**을 만들 때 접근 방식을 **Public**으로 고르고 이 프로젝트에 연결합니다. `BLOB_READ_WRITE_TOKEN`이 자동으로 들어갑니다.
3. **환경변수 입력**: Vercel → Project → Settings → Environment Variables에 넣습니다.
   - `ADMIN_PASSWORD`: 관리자 로그인 비밀번호 (길고 추측하기 어렵게)
   - `ADMIN_SESSION_SECRET`: `openssl rand -base64 32`로 만든 임의 문자열
4. **다시 배포(Redeploy)** 합니다. 환경변수는 다시 배포해야 반영됩니다.

로컬에서도 같은 DB를 쓰려면 Vercel의 `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN` 값을 `.env.local`에 복사합니다.

> `DATABASE_URL`과 `BLOB_READ_WRITE_TOKEN`은 모든 데이터에 접근할 수 있는 값입니다. 깃에 올리거나 다른 사람에게 공유하지 마세요.

DB에 아직 저장된 값이 없는 항목은 코드에 있는 기본값(`lib/site-content.ts`)으로 표시됩니다.

## 새 신청 알림 메일 (선택)

신청이 들어올 때마다 지정한 이메일로 알림을 보냅니다. [Resend](https://resend.com)를 사용합니다(무료 하루 100통).

1. resend.com에 가입하고 **API Keys → Create API Key**로 키를 만듭니다.
2. Vercel 환경변수에 추가하고 다시 배포합니다.
   - `RESEND_API_KEY`: 만든 키 (`re_`로 시작)
   - `NOTIFY_EMAIL`: 받을 이메일. 여러 명이면 쉼표로 구분
3. Resend에 도메인을 인증하기 전에는 **Resend에 가입한 이메일로만** 받을 수 있습니다.

값이 없으면 알림만 건너뛰고 신청은 정상 저장됩니다. 차단된 번호, 중복·스팸으로 걸러진 신청은 알림을 보내지 않습니다.

## 메타 광고 추적

- 픽셀: 모든 공개 페이지 PageView, `/` ViewContent(`content_category: wedding_fair`), 신청 완료 시 주소가 `/?rsvp=done`으로 바뀌고 PageView + Lead(고급 매칭 포함)
- 전환 API: 신청이 저장되면 서버도 같은 이벤트 ID로 Lead를 보냅니다(메타가 중복 제거). Vercel 환경변수 `META_CAPI_TOKEN`이 있어야 동작합니다.
- 광고 출처: 광고 주소의 `utm_*`, `fbclid`, `gclid`를 30일간 기억했다가 신청과 함께 저장합니다. 관리자 신청 명단의 "유입" 칸과 CSV에 나옵니다.

## 개발

```bash
npm run dev     # http://localhost:3000, 관리자는 /admin
npm run build
npm run lint
```

## 구조

- `app/page.tsx`, `app/_components/landing.tsx`: 사이트의 유일한 공개 페이지. 관리자 편집 항목은 `lib/content.ts`의 `getSiteContent()`에서 읽습니다(캐시, 저장 시 즉시 갱신).
- `app/_content.ts`: 코드로만 관리하는 고정 문구(품격, 사은품, 프리미엄 혜택, 웨딩홀, 허니문, 예물·예복·한복·가전, FAQ 등)
- `lib/seo.ts`: 검색 제목·설명·키워드("제주웨딩박람회"), canonical 도메인, JSON-LD(Event·FAQPage·WebSite)
- `app/actions.ts`: 참가신청 접수
- `app/admin/`: 관리자 화면과 Server Actions
- `lib/`: 데이터 형식·기본값(`lib/site-content.ts`), DB 연결(`lib/db.ts`), 로그인 세션. 지역 구조(`lib/regions.ts`)는 남겨 두어 저장된 키가 `jeju:<섹션>`입니다.
- `proxy.ts`: 로그인하지 않은 `/admin` 접근을 로그인 페이지로 보냄
