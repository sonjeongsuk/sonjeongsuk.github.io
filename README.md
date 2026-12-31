# 손정숙 디지털세상 홈페이지

청주 스마트폰·AI 강사 손정숙의 홈페이지 파일입니다.

- 주소: https://sonjs.com
- 운영: GitHub Pages (이 저장소 main 브랜치에 올리면 1~2분 뒤 자동 반영)
- 강의 문의 접수: 구글 Apps Script 웹앱 → 구글 시트 '홈페이지 강의문의 접수' 저장 + 메일 알림
- 이전: 2026-12-09 Netlify에서 GitHub Pages로 옮김 (예전 기록은 비공개 저장소 sonjeongsuk-site에 보관)

| 파일 | 페이지 |
|---|---|
| index.html | 홈(메인) |
| courses.html | 교육과정 |
| learn.html | 혼자 배우기 |
| books.html, book-01~09.html | 북인사이트 |
| news.html | 강의 소식 |
| files.html | 자료실 |
| about.html | 강사 소개 |
| contact.html | 강의 문의 |
| admin.html | 관리자(로그인 필요) |
| CNAME | 도메인 sonjs.com 연결 |

## 고칠 때 알아 둘 점 (2026-12-30 최적화)

- 글꼴: 지마켓 산스를 홈페이지에 직접 둠(gmarket-*.woff2). `core`에 홈페이지에서 쓰는 글자, `ks`·`rest`에 나머지 글자가 있어 새 글을 써도 그대로 나옴
- style.css, site.js, books.css를 고치면 각 html의 `?v=20261231` 숫자를 새 날짜로 바꿀 것
- 강사 사진을 바꾸면 profile.jpg(공유용)와 profile-s.webp(폭 400, 홈), profile-m.webp(폭 720, 강사 소개) 세 개를 함께 바꿀 것
- 수업 사진: `이름.jpg`(크게 보기)와 `이름-t.webp`(폭 480 미리보기)를 짝으로 올릴 것
- 새 페이지를 만들면 canonical 주소를 넣고 sitemap.xml에 한 줄 추가할 것
- google*.html, naver*.html은 검색엔진 소유확인 파일이라 지우면 안 됨
- 첫 화면 배경: 12월 1~26일 크리스마스, 12월 27일~1월 7일 새해 인사 (site.js, index.html)
- quiz.html: 스마트폰 퀴즈 65문제 (2026-12-31 공개, 메뉴 ‘퀴즈’)
- learn-*.html 15개: 따라 하기 한 편씩. learn.html은 목록. 내용을 고치면 두 곳의 제목을 맞출 것. 예전 주소 /learn#이름은 새 쪽으로 저절로 넘어감
- 나의서재·관리자 단추는 모든 쪽 맨 아래(footer .private-nav)에 있음
