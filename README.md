# GONGSIM-01 · 공심의 공부 · 만들기 기록

데이터시트 느낌의 GitHub Pages 블로그 (Jekyll). 주소: https://gongsim.github.io

## 어디를 고치면 되나요

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 사이트 이름, 강조 색, 이메일 | `_config.yml` |
| 프로필 (소개, 기술, 경력) | `_data/profile.yml` |
| 프로젝트 | `_projects/` 폴더의 `.md` 파일 |
| 공부 노트 (블로그 글) | `_posts/` 폴더의 `.md` 파일 |
| 사진 | `assets/img/` 폴더 |
| 디자인 | `assets/css/site.css` |

`[대괄호]` 로 된 부분이 채워 넣을 자리예요.

## 공부 노트 쓰기

`_posts/` 에 `연-월-일-영문제목.md` 이름으로 파일을 만듭니다. 예: `_posts/2026-12-20-i2c-basics.md`

```markdown
---
title: I2C 통신 정리
category: 임베디드
summary: 목록에 보일 한 줄 요약
---

여기부터 본문을 마크다운으로 씁니다.
```

`category` 에 쓴 값이 공부 페이지의 분류 버튼으로 자동으로 생깁니다.

## 프로젝트 추가

`_projects/` 에 `.md` 파일을 만듭니다. (`an-001-esp-home-automation.md` 참고)

```markdown
---
code: AN-004
title: 프로젝트 이름
date: 2026-12-20
summary: 카드에 보일 한두 줄 소개
image: /assets/img/an-004.jpg
specs:
  HW: ESP32 · 센서
  FW: C++
repo: https://github.com/gongsim/저장소
---

본문
```

진행 중인 프로젝트는 `wip: true` 를 넣으면 점선 카드로만 표시됩니다.

## 올리기

GitHub 웹에서 파일을 바로 수정하거나(연필 아이콘), 컴퓨터에서 고친 뒤 `git push` 하면 1~2분 뒤 사이트에 반영됩니다.

## 내 컴퓨터에서 미리보기 (선택)

Ruby가 설치돼 있다면:

```bash
bundle install
bundle exec jekyll serve
```

→ http://localhost:4000
