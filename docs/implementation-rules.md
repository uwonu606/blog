# 구현 규칙

[open-questions.md](open-questions.md) 의 "일하는 사람이 정해도 되는 것" 여섯을 정한 것이다. 여섯 모두 owner 가 맡긴 몫이라 agent 가 정했고, owner 가 자기 말로 고르거나 고치기 전까지 agent 가 정한 것으로 둔다. 근거는 Astro·Cloudflare Pages·IndexNow·Bing·Google·Claude Code 의 공식 문서이고, 2026-11-30 에 읽었다. 코드가 없어 build 로 확인한 것은 없다.

| 물음 | 정한 것 |
|---|---|
| 글 주소(slug) | 파일 이름이 slug 다. 영어 소문자 kebab-case, 날짜와 한글을 넣지 않는다 |
| `.md` 판 | `/notes/<slug>.md` 처럼 HTML 쪽과 나란한 주소에 둔다. frontmatter 머리말과 md 본문 그대로, 그림 글자를 담는다 |
| 글 안의 HTML | MDX 를 쓰지 않고 `.md` 에 날 HTML 로 끼운다. 공통 틀은 전역 CSS class 묶음이다 |
| 고친 날 | frontmatter 의 `updated` 에 손으로 적는다. git 날짜를 쓰지 않는다 |
| 글쓰기 지침 파일 | `.claude/rules/writing.md`, `paths` 로 글 파일에만 걸리게 한다 |
| IndexNow | build 때 보내지 않는다. 배포가 끝난 뒤 바뀐 글의 주소만 script 로 보낸다 |

## 글 주소(slug)

**정한 것**: 글 파일 이름이 slug 다(`src/content/notes/astro-cloudflare-pages.md` → `/notes/astro-cloudflare-pages/`). slug 는 영어 소문자와 숫자를 hyphen 으로 잇는다. 날짜와 한글을 넣지 않고, frontmatter 의 `slug` 로 덮어쓰지 않는다. 공개한 slug 는 바꾸지 않고, 바꿔야 하면 Cloudflare Pages 의 `_redirects` 로 옛 주소를 잇는다. products 의 `<name>` 은 제품 이름의 영어 철자를 같은 규칙으로 쓴다.

**근거**
- Astro 의 glob loader 는 파일 이름에서 id 를 만든다: "By default it uses github-slugger to generate a slug with kebab-cased words." ([Content Loader API](https://docs.astro.build/en/reference/content-loader-reference/)). 대문자는 소문자가 되고, frontmatter 의 `slug` 로 덮어쓸 수 있다([Content collections](https://docs.astro.build/en/guides/content-collections/)). 파일 이름 하나로 주소가 정해지면 주소를 두 곳에서 맞출 일이 없다.
- github-slugger 2.0.0 을 직접 돌려 보니 한글은 지우지 않고 남긴다: `"Astro 블로그 만들기"` → `astro-블로그-만들기`. Astro 안에서 돌린 것은 아니다.
- Google 은 "characters in the non-ASCII range should be percent encoded" 라고 하고, 낱말은 hyphen 으로 가르기를 권하며 `/APPLE` 과 `/apple` 을 다른 주소로 본다([URL structure](https://developers.google.com/search/docs/crawling-indexing/url-structure)). 한글 slug 는 공유하면 `%EB%B8%94…` 로 늘어나 읽히지 않는다.
- 영어 slug 는 DESIGN.md 의 "도구·개념의 영어 이름을 한국어 곁에 적는다"와 맞는다. [추정] 날짜를 넣으면 글을 고쳐 고친 날이 바뀌어도 주소에 옛 날짜가 남는다(근거 문서 없음, 규칙에서 끌어냄).

**다르게 정했으면**: 한글 slug 면 주소가 제목과 같아지지만 공유한 주소가 percent-encoding 으로 길어진다. 날짜를 넣으면(`/notes/2026/…`) 같은 slug 를 해마다 쓸 수 있지만 주소가 한 층 깊어진다.

## `.md` 판의 주소와 담는 것

**정한 것**
- 주소는 HTML 쪽과 나란히 `/notes/<slug>.md`, `/work/<slug>.md` 다. `/notes/<slug>/index.md` 로 두지 않는다. Astro 의 endpoint `src/pages/notes/[slug].md.ts` 가 `getStaticPaths()` 로 글마다 구워 낸다.
- 담는 것: 맨 위에 제목, 쓴 날, 고친 날, HTML 쪽의 canonical 주소를 적고, 그 아래에 글의 md 본문을 그대로 둔다. 끼운 날 HTML 은 본문에 있는 그대로 남는다. `.drawio.svg` 그림은 이미지 줄 아래에 HTML 쪽의 `<details>` 와 같은 뽑은 글자를 붙인다. 두 쪽이 같은 뽑기 함수를 쓴다.
- HTML 쪽 `<head>` 에 `<link rel="alternate" type="text/markdown" href="/notes/<slug>.md">` 를 둔다.
- `_headers` 에 `/*.md` 의 `Content-Type: text/markdown; charset=utf-8` 를 적는다.

**근거**
- Astro 의 endpoint 는 파일 이름의 확장자를 남긴다: `src/pages/builtwith.json.ts` → `/builtwith.json`. 확장자 있는 endpoint 는 `trailingSlash` 설정과 상관없이 끝 slash 없이 열린다([Endpoints](https://docs.astro.build/en/guides/endpoints/)). 그래서 `/notes/x/` 곁에 `/notes/x.md` 가 자연스럽게 나온다.
- Cloudflare Pages 가 끝 slash 주소로 이어 주는 것은 `index.html` 뿐이다: "`/about/index.html` will be redirected to `/about/`" ([Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/)). `index.md` 는 이 규칙에 들지 않아 `/notes/x/index.md` 라는 긴 주소로만 열린다.
- 글 entry 에는 "a `body` containing the raw, uncompiled body of a Markdown, MDX, or Markdoc document" 가 있다([Content collections](https://docs.astro.build/en/guides/content-collections/)). 본문을 다시 만들 필요 없이 그대로 내면 된다.
- research.md Q1: md 판에서 컴포넌트가 빈자리가 됐다(Tobias 외 2명), 그림만 두면 AI 에게 빈칸이다(Q2, 3명). 그래서 날 HTML 은 본문에 남기고 그림 글자는 붙인다.
- Cloudflare Pages 는 응답마다 `Content-Type` 을 붙이고 `_headers` 로 static asset 의 header 를 덮어쓸 수 있다([Headers](https://developers.cloudflare.com/pages/configuration/headers/)). `.md` 에 어떤 type 을 붙이는지는 문서에 없어 직접 적는다.

**다르게 정했으면**: `/notes/x/index.md` 면 HTML 과 md 가 한 폴더에 모이지만 주소가 길고 slash 규칙이 HTML 과 달라진다. 그림 글자를 빼면 md 판이 본문과 똑같아져 만들기는 쉽지만 그림 자리가 비고, 날 HTML 을 빼면 표·그림 HTML 의 내용이 md 판에서 사라진다.

## 글 안의 HTML 과 공통 틀

**정한 것**: 글은 `.md` 로만 쓰고 MDX 를 들이지 않는다. AI 가 만든 HTML 은 `.md` 안에 날 HTML 로 끼운다. 공통 틀은 컴포넌트가 아니라 전역 stylesheet 의 CSS class 묶음이다. 끼우는 HTML 은 바깥을 `<figure class="embed">` 하나로 감싸고, 안에서는 정해 둔 class 만 쓰며 `<style>`·`<script>`·`style` 속성을 쓰지 않는다. class 목록은 글쓰기 지침에 적는다.

**근거**
- Astro 의 `.md` 는 HTML 요소를 받는다. 컴포넌트를 쓰려면 "add the `@astrojs/mdx` integration" 해야 한다([Markdown](https://docs.astro.build/en/guides/markdown-content/)). 날 HTML 만으로 되면 integration 하나를 덜 든다.
- 날 HTML 은 entry 의 `body` 에 그대로 있어 `.md` 판에 내용이 남는다. MDX 컴포넌트는 `<Chart />` 같은 태그만 남아 컴포넌트마다 md 판 출력을 따로 정해야 한다(research.md Q1, Tobias 외 2명).
- DESIGN.md 는 끼우는 HTML 을 JS 없는 HTML·CSS 로 두고 스타일은 공통 틀을 쓰게 정했다. CSS class 는 JS 없이 그 규칙을 채우는 가장 작은 꼴이다. `<style>`·`style` 속성을 막는 것은 글마다 스타일을 새로 짓지 않게 하려는 것이다.

**다르게 정했으면**: MDX 컴포넌트면 공통 틀을 props 로 강제할 수 있어 글이 틀을 벗어나기 어렵지만, md 판 출력과 MDX integration 을 따로 맡아야 한다. [추정] class 묶음은 글이 정해 둔 class 를 지키는지 build 가 막지 않으므로, 어기는지 보려면 build 때 class 목록을 거르는 검사를 따로 붙여야 한다(규칙에서 끌어냄).

## 고친 날의 출처

**정한 것**: frontmatter 에 `date`(쓴 날)와 `updated`(고친 날)를 손으로 적는다. `updated` 가 없으면 쓴 날을 쓴다. 쪽의 고친 날, sitemap 의 `lastmod`, `.md` 판의 고친 날이 모두 이 값을 쓴다. 오타·꼴만 고친 commit 에는 `updated` 를 올리지 않고, 내용이 바뀐 때만 올린다. 이 기준은 글쓰기 지침에 적는다.

**근거**
- Astro 의 recipe 는 `git log -1 --pretty="format:%cI"` 로 고친 날을 뽑지만, 이 값이 "may not be accurate on some deployment platforms" 라고 적는다([Add last modified time](https://docs.astro.build/en/recipes/modified-time/)).
- Cloudflare Pages 가 shallow clone 을 하는지 공식 문서에는 없다([Build image](https://developers.cloudflare.com/pages/configuration/build-image/), [Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/), [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)). 커뮤니티에는 shallow clone 이라 git 날짜가 틀렸다는 글과 `git fetch --unshallow` 를 build 명령 앞에 붙이라는 글이 있다([Hugo forum](https://discourse.gohugo.io/t/lastmod-from-gitinfo-shows-correctly-with-hugo-serve-locally-but-is-overwritten-on-cloudflare-pages-deploy/46009)).
- git 날짜는 오타나 여러 글을 한 번에 고친 commit 에도 움직인다. research.md 의 "날짜를 밝히고 자주 고친 최신 글" 절에서 해 본 사람들은 build 마다 lastmod 를 찍지 않았고, lastmod 를 늘 오늘로 찍으면 믿지 않게 된다고 했다(퍼널해커_장원근 외 2명). 손으로 적으면 날짜가 내용이 바뀐 때만 움직인다.

**다르게 정했으면**: git 날짜면 손으로 적을 일이 없고 잊을 일도 없지만, Cloudflare Pages build 명령에 unshallow 를 붙여야 하고 오타 commit 에도 날짜가 움직인다.

## 글쓰기 지침 파일

**정한 것**: `.claude/rules/writing.md` 에 둔다. frontmatter 의 `paths` 를 `src/content/**/*.md` 로 해서 글 파일을 읽고 쓸 때만 읽히게 한다. 저장소 뿌리의 `CLAUDE.md` 는 지금처럼 agent skill 설정만 둔다.

**근거**
- 저장소 뿌리에 이미 `CLAUDE.md` 가 있다. Claude Code 는 `CLAUDE.md` 가 있으면 `AGENTS.md` 를 읽지 않는다: "By default, Claude reads `AGENTS.md` only when you have no `CLAUDE.md` in your working directory or above it." ([memory](https://code.claude.com/docs/en/memory)). 하위 폴더의 `AGENTS.md` 도 그 폴더에 `CLAUDE.md` 가 없고 위와 같은 조건일 때만 읽힌다. 그래서 `AGENTS.md` 로 두면 `@AGENTS.md` import 가 따로 있어야 한다.
- path-scoped rule 은 "loads when Claude uses the Read, Write, or Edit tool on a matching file" 이다(같은 문서). 새 글을 Write 로 만들 때도 걸린다. 하위 폴더의 `CLAUDE.md` 는 "another file in that subdirectory" 를 읽거나 쓸 때 읽히는데, 그 아래 폴더(`src/content/notes/`)의 새 파일에도 걸리는지는 문서에 없다.
- 글을 쓰지 않는 일(사이트 코드)에는 이 지침이 context 에 들지 않는다.

**다르게 정했으면**: `AGENTS.md` 면 Claude Code 밖의 coding agent 도 같은 파일을 읽을 수 있지만, 뿌리 `CLAUDE.md` 에 import 줄을 두어야 하고 글 쓸 때가 아닐 때도 읽힌다. 뿌리 `CLAUDE.md` 에 적으면 파일은 하나로 끝나지만 모든 session 에 글쓰기 규칙이 실린다.

## IndexNow 를 보내는 때

**정한 것**: build 때 보내지 않는다. 배포가 끝나 새 주소가 열린 뒤, 지난번에 보낸 commit 과 지금 commit 사이에 더하거나 고치거나 지운 글의 주소만 `scripts/indexnow` 로 보낸다. 처음에는 배포를 확인한 사람이 손으로 돌린다. key 파일은 `public/<key>.txt` 로 사이트 뿌리에 둔다. 손으로 돌리다 잊는 일이 생기면 GitHub Actions 로 옮긴다.

**근거**
- IndexNow 는 "added, updated, or deleted" 된 주소를 보내라고 하고, "automate submission of URLs as soon as the content is added, updated, or deleted" 를 권한다. key 는 "place your file key at the root directory" 를 강하게 권한다([IndexNow documentation](https://www.indexnow.org/documentation)).
- Bing 은 "you should publish only URLs changing (added, updated, or deleted)" 라고 하고, 너무 많이 보내면 429 "Too Many Requests (potential Spam)" 를 돌려준다([Bing IndexNow](https://www.bing.com/indexnow/getstarted)).
- [추정] Cloudflare Pages 는 build 가 0 으로 끝난 뒤에 asset 을 올리므로([Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)), build 안에서 보내면 주소가 열리기 전에 알리게 된다. 또 build 는 preview branch 에도 돌고 바뀌지 않은 글까지 보내기 쉽다(문서의 build 순서에서 끌어냄, 해 본 사례 없음).
- 바뀐 글을 git diff 로 가르려면 지난번 commit 까지의 history 가 있어야 하는데, Cloudflare Pages build 의 clone 깊이는 확인하지 못했다(위 "고친 날" 절). 로컬 저장소에서 돌리면 이 문제가 없다.

**다르게 정했으면**: build 때 보내면 잊을 일이 없지만 열리기 전의 주소를 알리고, 바뀌지 않은 주소를 거르는 일을 build 환경에서 해야 한다. 처음부터 GitHub Actions 로 두면 손이 들지 않지만, Cloudflare Pages 배포가 끝난 때를 받아 오는 길을 먼저 만들어야 한다.

## 확인하지 못한 것

- Cloudflare Pages 가 `.md` 에 어떤 `Content-Type` 을 붙이는지, `_headers` 로 `Content-Type` 을 덮어쓸 수 있는지. 문서는 header 를 덮어쓸 수 있다고만 한다. 첫 배포에서 `curl -I` 로 본다.
- Cloudflare Pages build 가 shallow clone 인지. 공식 문서에 없고 커뮤니티 글만 있다. build 명령에 `git rev-parse --is-shallow-repository` 를 넣어 보면 안다.
- Astro glob loader 가 한글 파일 이름을 어떻게 바꾸는지는 github-slugger 만 돌려 보았고 Astro 안에서는 보지 않았다. 영어 파일 이름만 쓰므로 규칙에는 걸리지 않는다.
- Cloudflare Pages 배포가 끝난 때를 GitHub Actions 가 받을 수 있는지(GitHub deployment status 를 남기는지). IndexNow 를 자동으로 옮길 때 본다.
