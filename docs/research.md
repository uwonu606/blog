# 조사 정리

[DESIGN.md](../DESIGN.md) 의 설계가 기대는 근거다. 2026-11-29 에 개인 블로그·사이트가 AI 답에 인용된 일을 겪은 사람의 글 131편을 읽고, 물음마다 겪은 사람들이 어느 쪽에 섰는지를 셌다. 조사의 지도, 원문 조각, 출처 목록 전체는 이 저장소에 넣지 않았다. 인용은 조사할 때 원문과 대조했다.

## 읽는 법

물음은 넷이다.

| 물음 | 무엇을 물었나 | 설계에서 쓰인 곳 |
|---|---|---|
| Q1 (정함) | 게시글을 md 대신 HTML로 쓰게 할까, md에 AI가 만든 HTML·그림을 끼우게 할까 | DESIGN.md 의 사이트, 글 안의 HTML 과 그림, 글의 틀 |
| Q2 (정함) | draw.io 그림을 글에 어떤 모양으로 넣을까 | DESIGN.md 의 글 안의 HTML 과 그림 |
| Q3 | AI(ChatGPT·Perplexity·Claude·Google AI Overviews)는 실제로 어떻게 검색해 인용할 글을 고르나 | DESIGN.md 의 글의 종류와 주소(notes), AI 에 찾히는 법이 기대는 배경 |
| Q4 (정함) | 개인 블로그가 AI 답에 인용되려면 글과 사이트를 어떻게 만들어야 하나 | DESIGN.md 의 글의 종류와 주소, 글의 틀, AI 에 찾히는 법, 하지 않는 것, 재는 법 |

물음마다 절이 여럿 있고, 절 하나가 확인한 말 하나다. `흔한 믿음:` 으로 시작하는 절은 조사 전부터 널리 하던 말이고, `새로 나온 말:` 로 시작하는 절은 글을 읽다가 새로 나온 말이다. 절 안의 줄은 이 순서로 놓인다.

| 줄 | 담은 것 |
|---|---|
| **겪은 사람들은** | 몇 명이 어느 쪽에 섰는지와 그 요약. "갈린다"로 시작하면 양쪽에 선 사람이 다 있다는 뜻이다 |
| **~쪽의 말** | 그쪽을 보여 주는 원문 한 마디의 번역, 말한 사람, 출처 링크 |
| **~다는 N명** | 그쪽에 선 사람이 누구인지 |
| **이런 조건을 단 사람도 있다** | 어느 쪽에 서기보다 조건을 붙인 말 |
| **그대로 믿기 전에** | 말한 사람이 파는 것, 규모나 시기의 차이, 찾지 못한 것 |

숫자는 그쪽에 선 사람의 수다. 한 사람이 양쪽에 설 수 있다. DESIGN.md 의 괄호 속 숫자와 사람 이름은 이 문서의 해당 절에 출처 링크와 함께 있다.

## 물음마다 나온 말

**Q1 (정함) 게시글을 md 대신 HTML로 쓰게 할까, md에 AI가 만든 HTML·그림을 끼우게 할까**

- AI가 만든 HTML이 md보다 낫다는 믿음은 의견이 나뉜다. 글 안에 그림을 넣으니 더 잘 들어왔다는 사람이 7명이고, md가 더 분명하다는 독자가 1명이다.
- 해 본 사람은 대부분(10명) 기본은 md로 쓰고 필요한 글에만 HTML·컴포넌트를 끼웠다. 섞으니 관리가 어려웠다는 2명과는 의견이 나뉜다.
- JS로 그린 글·그림이 AI에게 안 보인다는 말도 의견이 나뉜다. 13명은 안 보였다고 했고, 1명은 2026년 9월부터 OpenAI 봇이 JS를 돌린다고 했다.

**Q2 (정함) draw.io 그림을 글에 어떤 모양으로 넣을까**

- .drawio 하나를 원본으로 두는 것은 의견이 나뉜다. Mermaid·SVG처럼 다른 원본을 고른 사람이 7명이고, .drawio 원본으로 된다는 사람이 4명이다. 일본어로 찾은 블로그 글은 모두 편집 데이터를 품은 .drawio.svg·.drawio.png를 썼다.
- 그림만 두면 AI에게 빈 곳이 된다는 사람이 3명이다. 해 본 사람은 접힌 블록이나 HTML·CSS 그림으로 같은 내용을 글로 곁에 두었다.
- .drawio.svg로 넣은 사람 셋은 다크 모드에서 투명 배경 때문에 그림이 잘 안 보이는 일을 겪었다.

**Q3 AI(ChatGPT·Perplexity·Claude·Google AI Overviews)는 실제로 어떻게 검색해 인용할 글을 고르나**

- 구글 SEO를 잘하면 AI 인용이 따라오는지는 의견이 나뉜다. 구글 순위와 따로 논다는 사람이 13명이고(그 가운데 셋은 인용 출처의 60~88%가 구글 상위 10 밖이라고 쟀다), 검색 색인에 먼저 들어야 한다는 사람이 18명이다. 여럿이 ChatGPT는 구글이 아니라 Bing 색인을 따른다고 했다.
- AI가 돌리는 검색어는 질문과 글자가 같은 것이 없었고, 한국어 질문의 3분의 1이 영어 검색어로 바뀌었다. 그 낱말이 글에 그대로 있어야 하는지는 7명과 6명으로 나뉜다.
- ChatGPT가 검색 전에 기억 속 이름을 검색어에 넣으면 그 이름은 68.9%가 답에 올랐고, 검색으로만 찾힌 이름은 2.1%였다는 말이 있다. 이것도 첫 검색 뒤에 이름이 나온다는 반대 말과 나뉜다.

**Q4 (정함) 개인 블로그가 AI 답에 인용되려면 글과 사이트를 어떻게 만들어야 하나**

- 키워드·질문 문장을 맞춰 써도 답에 안 나왔다는 사람과, 페이지에 그 낱말이 없으면 AI가 버린다는 사람이 9명씩으로 나뉜다.
- llms.txt를 두고 로그를 센 19명 대부분이 AI 답을 만드는 봇의 요청을 거의 보지 못했다. 꾸준히 읽은 것은 사람이 가리킨 코딩 에이전트였다.
- 학습용 크롤러와 답할 때 쓰는 크롤러를 나눠서 열어야 했다는 사람이 15명이다. robots.txt 앞의 Cloudflare·호스트 설정이 막고 있던 일이 잦았다.

## Q1 (정함) 게시글을 md 대신 HTML로 쓰게 할까, md에 AI가 만든 HTML·그림을 끼우게 할까

### 흔한 믿음: 개인 블로그는 정적 사이트 생성기(Hugo·Astro·Jekyll)에 GitHub Pages·Cloudflare Pages가 기본 선택이다

- **겪은 사람들은** 갈린다. 정적 생성기로 글을 구워 GitHub Pages·Cloudflare Pages에 올리는 사람이 12명이고, 다른 길로 만든 사람이 5명이다. 다른 길로 만들었다는 쪽은 Claude가 코드를 다 쓰는 PHP 사이트(Shinobis_ia·ohugonnot), 직접 만든 SSG(ifmkl), 10만 줄 넘는 Next.js 앱(Josh W. Comeau), 호스팅 블로그(naokirin)를 골랐다.
- **Pages에 올린다는 쪽의 말** — 가장 고전적인 GitHub Pages나 새로 뜬 Cloudflare Pages에, 몇십 위안으로 10년짜리 xyz 숫자 도메인만 사 두면 글이 오래 인터넷에 남는다 — MFWT [출처](https://www.v2ex.com/t/1209554)
- **다른 길로 만들었다는 쪽의 말** — 바닐라 PHP 8.2, MariaDB, Apache, cPanel 공유 호스팅. 한 달 10달러도 안 낸다. 코드는 전부 Claude가 쓴다. — Shinobis_ia(UX 디자이너, shinobis.com) [출처](https://coderlegion.com/18044/im-a-designer-not-a-developer-heres-how-i-got-ai-models-to-cite-my-blog)
- **Pages에 올린다는 12명** — 개인·기술 블로그를 꾸리는 사람 8명(zatoima · Simon Willison · Flavio Copes · Sid Bharath · ksopyla · Suganthan Mohanadasan · shuaibird · Coldrain), 블로그를 새로 만들거나 고르는 중인 사람 2명(MFWT · S.Inoue), 블로그 도구를 여러 번 옮긴 사람 1명(Esther), 아는 업체의 Astro 사이트를 만들어 준 GEO 실습 글쓴이 1명(퍼널해커_장원근)
- **다른 길로 만들었다는 5명** — 블로그를 꾸리는 사람 3명(Shinobis_ia · ohugonnot · Josh W. Comeau), 자기 요구에 맞는 SSG를 AI로 만들어 쓴다는 GeekNews 댓글 1명(ifmkl), GitHub Pages 길을 빼고 호스팅 블로그로 간 사람 1명(naokirin)
- **이런 조건을 단 사람도 있다**
  - 글이 늘거나 자주 올리면 빌드·배포 시간이 걸림이 된다(DeKu 외 4명)
  - 블로그 대신 남이 운영하는 플랫폼(blot.im·X)으로 옮겼다(haruhi 외 1명)
  - 플랫폼은 나중에 다시 내보내기가 쉬운지 봐야 갇히지 않는다(Derek Haines)
  - 정적 사이트에는 요청을 받는 서버가 없어서, md 판 같은 일은 build 때나 CDN edge에서 해야 한다(Joost de Valk)
  - 직접 짠 script로 build 때 정적 HTML을 굽기도 한다(New Way Capital Advisory)
  - 네이버 검색 유입은 네이버 블로그로 따로 받고, 거기서는 AI 인용을 포기한다(황영아_벨라)
  - 읽는 사람이 있는 나라에서 그 호스팅에 닿는지 본다(jydeng)
- **그대로 믿기 전에** — 다른 길로 만들었다는 쪽의 Shinobis_ia와 ohugonnot는 PHP 호스팅이나 Apache+PHP 사이트를 이미 가진 사람의 사정이다. 빌드 시간 걱정은 한 시간에 글 다섯 편(체크)이나 MkDocs 6~9분(ksopyla)처럼 새 개인 블로그보다 큰 규모에서 나왔다. 접속 지역 이야기(jydeng)는 중국 안 접속을 두고 한 말이다.

### 흔한 믿음: md에 컴포넌트·HTML 조각을 끼우는 방식(MDX, Astro·Hugo shortcode)이 md의 쓰기 쉬움과 HTML의 표현을 둘 다 준다

- **겪은 사람들은** 갈린다. 기본은 md로 쓰고 컴포넌트나 HTML이 필요한 글·자리에만 끼운다는 사람이 10명이고, md와 HTML·shortcode가 섞여 관리가 어려워졌거나 호환성 때문에 MDX를 고르지 않았다는 사람이 2명이다. 해 본 사람들은 글 단위로 나눴다. stca는 기본을 .md로 두고 컴포넌트가 필요한 페이지만 .mdx로 바꿨고, Eli Lennox는 React가 나은 것만 React로 두었다.
- **필요한 곳만 끼운다는 쪽의 말** — 컴포넌트가 React로 더 잘 되면 React를 쓰고, 단순한 정적 조각이면 그냥 HTML/CSS다. — Eli Lennox(Sentry, 약 2,500쪽을 CMS에서 Astro·Markdown으로 옮긴 개발자) [출처](https://blog.sentry.io/cut-build-times-delete-cms/)
- **섞으면 관리가 어렵다는 쪽의 말** — 시간이 지나며 사이트는 HTML과 shortcode가 잔뜩 섞인 Markdown으로 조금씩 바뀌었고, 그래서 콘텐츠를 관리하기 더 어려워졌다. — Esther (estherj-hsu) [출처](https://estherh.dev/blog/2026-Hexo-Hugo-Astro/)
- **필요한 곳만 끼운다는 10명** — 블로그·사이트를 꾸리는 사람 8명(Eli Lennox · stca · Josh W. Comeau · SeongHwa Lee · Coldrain · Flavio Copes · anon44707125 · steppa), HTML·MDX 블로그에서 다른 도구로 옮긴 사람 2명(Ryosuke · Dries Buytaert)
- **섞으면 관리가 어렵다는 2명** — Hexo·Hugo·Astro를 거쳐 옮긴 사람 1명(Esther), 블로그를 새로 고쳐 짜던 사람 1명(S.Inoue)
- **이런 조건을 단 사람도 있다**
  - 끼운 컴포넌트·shortcode는 그 빌드 밖으로 옮기면 돌지 않거나 손으로 정리해야 한다(stca 외 4명)
  - MDX 도구의 판이 바뀌거나 빌드가 끼어들면 되던 것이 깨진다(Ryosuke 외 2명)
  - MDX 컴포넌트 대신 HTML 표준 요소(Custom Elements), 코드 블록 안의 HTML, token 처리기로 끼운다(空雲 외 2명)
  - 큰 HTML이나 코드는 따로 파일로 두고 가리키거나 iframe으로 끼운다(owent 외 1명)
  - 글 대부분은 md 그대로 두고 몇 파일만 컴포넌트를 쓴다(Ryosuke)
  - md를 중간물로 두고, LLM이 md의 표를 바탕으로 SVG 그림을 넣은 판을 만든다(edoloughlin)
  - 블로그의 컴포넌트를 Claude Code가 알아서 말 한마디로 끼워 준다(Sid Bharath)
  - Content Collections 없이 md 파일을 바로 읽어 옛 블로그(Hexo)의 글 형식을 그대로 둔다(Coldrain)
- **그대로 믿기 전에** — Eli Lennox는 회사 사이트 약 2,500쪽을 옮긴 경우라 개인 블로그와 규모가 다르다. 섞으면 관리가 어렵다는 쪽은 2명뿐이고, 그 가운데 Esther는 여러 해에 걸쳐 도구를 세 번 바꾸며 어려움이 쌓인 경우다. 필요한 곳만 끼운다는 쪽 대부분은 사람이 손으로 컴포넌트를 쓴 경험이다. AI가 글마다 HTML·그림을 만들어 끼운 경험은 空雲·owent·edoloughlin·Sid Bharath 정도다. 이동성을 이유로 md를 고른 사람(S.Inoue·stca)은 Zenn·Qiita·iThome에도 같은 글을 내는 사람이라, 한 블로그에만 쓴다면 덜 걸린다.

### 흔한 믿음: 페이지마다 md 판(.md URL)을 같이 내면 AI 에이전트가 글을 더 잘 읽는다

- **겪은 사람들은** 갈린다. md 판이 HTML보다 짧고 본문이 앞에 와서 에이전트가 더 잘 읽는다는 사람이 8명이고, 로그를 재 보니 md 판을 읽는 AI가 거의 없었다는 사람이 3명이다. 해 본 사람들은 build 때 .md 파일을 구워 rel=alternate 링크로 이었다(Flavio Copes·Joost de Valk). md를 가져간 것은 대부분 Claude Code였다.
- **md 판이 낫다는 쪽의 말** — 짧은 HTML은 25,925자이고 첫 제목이 21,009자째에 나온다. 81%가 상용구다. 짧은 Markdown은 6,024자이고 첫 제목이 314자째에 나온다. 상용구는 5.2%다. Markdown을 내주면 전체가 77% 줄고 첫 제목이 98% 앞당겨진다 — Rhyannon Joy [출처](https://rhyannonjoy.github.io/agent-ecosystem-testing/docs/anthropic-claude-api-web-fetch-tool/web-fetch-test-raw-findings)
- **거의 읽지 않았다는 쪽의 말** — 누군가 대화 중에 ChatGPT에 물을 때 페이지를 가져가는 fetcher인 ChatGPT-User는 거의 그려진 HTML만 읽는다: HTML 16,326건, Markdown 118건. — Rita Klubochkina, Travis Turner (Evil Martians) [출처](https://evilmartians.com/chronicles/which-ai-actually-reads-your-site-two-months-of-llm-traffic-measured)
- **md 판이 낫다는 8명** — 자기 사이트에 md 판을 내 본 사람 6명(Shinobis IA · toarusyakaijin · Flavio Copes · Suganthan Mohanadasan · Tw93 · Joost de Valk), 에이전트의 문서 fetch를 직접 시험한 사람 1명(Rhyannon Joy), 문서 호스팅 도구 회사 대표 1명(Adam Altman)
- **거의 읽지 않았다는 3명** — 자기 사이트의 AI 요청 로그를 잰 사람 3명(Rita Klubochkina · Travis Turner · Dries Buytaert)
- **이런 조건을 단 사람도 있다**
  - .md 주소와 rel=alternate 링크로 찾게 하느냐, 같은 주소에서 Accept: text/markdown 헤더로 주느냐에 따라 찾아오는 에이전트가 다르다(Joost de Valk 외 5명)
  - edge·CDN에서 HTML을 md로 바꾸면 과금, cache 꼬임, 소리 없는 실패가 따라와서 build 때 .md 파일을 굽는 쪽으로 갔다(Flavio Copes 외 2명)
  - 글에 박은 HTML 도구·컴포넌트는 md 판에서 빈자리가 된다. 그래서 태그마다 LLM용 출력을 따로 정해야 한다(Tobias 외 2명)
  - md 판을 실제로 가져가는 것은 Claude Code 같은 coding agent에 몰렸고, md 판을 가리키는 안내 링크(?ref=hint)를 따라온 요청은 0건이었다(Rita Klubochkina 외 1명)
  - User-Agent를 보고 봇에게만 md를 주면 cloaking이라 구글의 벌을 받는다(Tw93)
  - md 판 대신 글을 검색·열람하는 MCP 서버를 열었다(zatoima)
  - ChatGPT는 받은 HTML을 스스로 md로 바꿔 잘게 나눈다(David McSweeney)
- **그대로 믿기 전에** — md 판이 낫다는 숫자(Rhyannon Joy)는 내비게이션이 무거운 문서 사이트에서 잰 것이다. 내비게이션이 가벼운 개인 블로그 글이면 차이가 줄어든다. md 판이 낫다는 쪽에는 SEO·문서 도구를 파는 사람이 섞여 있다. Adam Altman은 Redocly CEO, Joost de Valk는 Yoast 창업자, Suganthan Mohanadasan은 AI SEO 대행사 공동창업자다. toarusyakaijin은 자기 시험이 N=1 시연이라고 밝혔다. 거의 읽지 않았다는 쪽 3명 가운데 Rita Klubochkina와 Travis Turner는 Evil Martians의 한 글을 함께 쓴 사람이라 로그는 두 곳뿐이다. 그 Evil Martians의 로그에서도 md 읽기의 94%가 Claude Code였다. 그래서 독자가 coding agent를 쓰는 개발자라면 무게가 달라진다. 글에 AI가 만든 HTML 그림이 들어가면 md 판에서 그 자리가 빈다는 점이 이 물음에 바로 걸린다.

### 흔한 믿음: AI가 만든 HTML 글은 md 글보다 표현이 풍부해 읽는 사람에게 더 낫다

- **겪은 사람들은** 갈린다. 글에 그림이나 상호작용을 넣었더니 더 잘 읽혔다는 사람이 7명이고, md가 더 분명하고 HTML의 장식이 싫다는 독자가 1명이다. 더 잘 들어왔다는 쪽이 넣은 것은 글 전체를 HTML로 바꾼 것이 아니라 글 안의 그림과 컴포넌트 몇 개였다. Taka Rin은 flowchart 두 개를 넣었고, Josh W. Comeau는 표준 md 요소 밖의 컴포넌트를 넣었다.
- **더 잘 들어왔다는 쪽의 말** — 전에 쓴 「자동 투고가 건너뛰어진 날」 글에 flowchart 그림을 두 개 넣어 봤더니, 내가 다시 읽어도 글만 있는 글보다 훨씬 머리에 잘 들어왔다. — Taka Rin(ferdinand5819) [출처](https://qiita.com/ferdinand5819/items/dd7524ad74531c47ce69)
- **md가 더 분명하다는 쪽의 말** — 바로 든 생각은 텍스트와 markdown이 더 분명하다는 것이다. HTML에서는 덧붙은 장식(테두리, 글머리표, 배지 등)이 싫다. — thih9 (HN 댓글) [출처](https://hn.svelte.dev/item/48071940)
- **더 잘 들어왔다는 7명** — 그림·HTML을 넣어 블로그 글을 쓰는 사람 5명(Taka Rin · Josh W. Comeau · 空雲 · yamato_snow · kaushalmodi), 상호작용 MDX 블로그에서 다른 도구로 옮긴 사람 1명(Ryosuke), Claude가 만든 HTML 문서를 읽은 HN 독자 1명(enraged_camel)
- **md가 더 분명하다는 1명** — Claude가 만든 HTML 문서를 읽은 HN 독자 1명(thih9)
- **이런 조건을 단 사람도 있다**
  - 사람에게 보기 좋은 HTML도 AI에게는 장식 class가 빽빽한 132KB 덩어리다(toarusyakaijin)
  - AI가 만든 HTML 꾸밈은 em-dash처럼 블로그 글에 붙는 AI 티가 되고 있다(dewey)
  - 글을 HTML로 두면 사람이 LLM과 함께 고쳐 쓰기 어렵다. 자기만 볼 설명이면 상관없다(tmhrtly)
- **그대로 믿기 전에** — 더 잘 들어왔다는 쪽은 대부분 글쓴이 자신의 판단이다(Taka Rin은 '내가 다시 읽어도'라고 적었다). 독자의 말은 HN 댓글 둘(thih9·enraged_camel)뿐이고, 그 스레드는 블로그 글이 아니라 Claude Code가 만든 설명·spec 문서를 두고 한 이야기다. 한국어로 AI가 만든 HTML 글을 올려 본 후기는 찾지 못했다.

### 흔한 믿음: 글마다 AI가 만든 HTML을 통째로 두면 글마다 스타일이 달라지고 몇 달 뒤 고치거나 옮기기 어려워진다

- **겪은 사람들은** 갈린다. 따로 만든 페이지를 template 몇 개로 묶거나 글에서 HTML을 걷어 내니 고치기 쉬워졌다는 사람이 4명이다. 작게 두면 LLM이 몇 분 만에 다시 쓰니 유지보수는 크게 중요하지 않다는 사람이 1명이다. 해 본 사람들은 모양을 맞추려고 기존 글의 URL, HTML 견본, 공유 template을 AI에게 주거나 inline style로 통일했다.
- **template으로 묶어 나아졌다는 쪽의 말** — 옮기는 동안 따로 만든 페이지 약 200개를 템플릿 3개로 합쳤고, 그래서 에이전트가 하는 수정이 훨씬 예측 가능해졌다. — Matt Henderson [출처](https://hendersonmatthew.substack.com/p/why-we-migrated-our-marketing-site)
- **작게 두면 된다는 쪽의 말** — 작게 둔다. 수백 줄이면 코드의 유지보수성은 크게 중요하지 않다. 웬만한 LLM이 읽고 무엇을 하는지 알며, LLM의 도움으로 처음부터 다시 쓰는 데 몇 분이면 된다. — Simon Willison [출처](https://simonwillison.net/2025/Dec/10/html-tools/)
- **template으로 묶어 나아졌다는 4명** — 회사 마케팅 사이트를 옮긴 마케팅 리더 1명(Matt Henderson), 20년 된 HTML 블로그를 md로 옮기는 사람 1명(Dries Buytaert), Hugo 블로그 글에서 HTML을 걷어 낸 사람 1명(anon44707125), 사이트 스타일이 바뀌면 어쩌나를 적은 HN 댓글 1명(stuaxo)
- **작게 두면 된다는 1명** — LLM으로 HTML 도구를 150개 넘게 만든 사람 1명(Simon Willison)
- **이런 조건을 단 사람도 있다**
  - 기존 글의 URL, HTML 견본, 공유 template, 전용 그림 profile을 AI에게 주어 모양을 맞춘다. 그냥 두면 세션마다 다른 스타일이 나왔다(Malcolm Low 외 5명)
  - 블로그의 테마 CSS, 다크 모드, 블록 크기 제한(50KB·500px)과 부딪힌다(yamato_snow 외 2명)
  - 블로그를 옮길 때 끼워 둔 shortcode·MDX와 md 처리기의 문법 차이를 맞추는 일이 힘들었다(Esther 외 2명)
  - build step 없이 CDN 의존만 두면 다른 곳에 옮기는 일이 복사로 끝난다(Simon Willison)
  - AI가 만든 페이지는 다 비슷해 보여서 Claude가 만든 티가 난다(fuglede_)
  - 그림을 넣으라고만 하면 Claude가 글자 수를 맞추려고 그림을 잘라 낸다(Taka Rin)
  - 글 하나가 React 컴포넌트이면 쓰기가 끔찍하고 콘텐츠를 데이터로 꺼낼 수 없다(Josh W. Comeau)
  - Mermaid·Chart.js·Excalidraw·draw.io를 한 블로그에서 받게 하는 데 AI 요청 75개, 2시간쯤이 들었다(owent)
- **그대로 믿기 전에** — 작게 두면 된다는 Simon Willison의 말은 블로그 글이 아니라 혼자 쓰는 HTML 도구 이야기다. template으로 묶어 나아졌다는 쪽은 규모가 크다. Matt Henderson은 약 200쪽짜리 회사 사이트이고, Dries Buytaert는 1,600편 넘는 글이다. stuaxo는 겪은 일이 아니라 걱정을 적었다. AI가 만든 통째 HTML 글을 올렸다가 되돌린 사람의 기록은 찾지 못했다.

### 흔한 믿음: AI 크롤러(GPTBot·ClaudeBot·PerplexityBot)는 자바스크립트를 실행하지 않아, JS로 그리는 글·그림은 AI에게 보이지 않는다

- **겪은 사람들은** 갈린다. 자기 서버 로그와 시험에서 JS로 그린 본문을 AI가 보지 못했다는 사람이 13명이다. 2026년 가을 로그에서 OpenAI의 OAI-SearchBot과 GPTBot이 JS를 실행해 페이지를 그리기 시작했다는 사람이 1명이다. 그 1명도 그리는 것은 일부 사이트뿐이고 바탕은 저장해 둔 HTML이라고 적었다. 해 본 사람들은 그림을 build 때 SVG로 굽거나(shuaibird·SeongHwa Lee) JS 없이 CSS와 `<details>`로 그렸다(空雲·윤원).
- **안 보였다는 쪽의 말** — 가장 많이 쓰는 미국 어시스턴트 여섯 — ChatGPT, Claude, Gemini, Perplexity, Meta AI, Microsoft Copilot — 은 미끼 값을 보고했다. 대부분은 서버에 페이지 요청 하나만 찍히고 그 뒤는 없었다 — Andre Alpar [출처](https://www.searchengineworld.com/do-ai-assistants-actually-render-your-javascript-when-grounding-we-put-it-to-the-test)
- **JS를 돌리기 시작했다는 쪽의 말** — 검색용 OAI-SearchBot과 학습용 GPTBot이 HTML을 가져가는 데 그치지 않고 JavaScript를 실행해 페이지를 그리게 된 것입니다. — hirajo(@SOHO 운영자) [출처](https://qiita.com/hirajo/items/46973d8b6e2c31d18607)
- **안 보였다는 13명** — 여러 사이트의 AI 검색·크롤러를 재 온 SEO·GEO 실무자 4명(Andre Alpar · 퍼널해커_장원근 · Glenn Gabe · David Konitzny), 자기 블로그·사이트의 로그를 본 사람 7명(윤원 · Suganthan Mohanadasan · 用户6170966 · Rita Klubochkina · 秋山大志 · Olga Braginskaya · Cihangir Bozdogan), 사이트를 막 연 사람 1명(New Way Capital Advisory), 에이전트의 fetch를 직접 시험한 사람 1명(Rhyannon Joy)
- **JS를 돌리기 시작했다는 1명** — 자사 SaaS 사이트 9개를 혼자 운영하며 로그를 잰 사람 1명(hirajo)
- **이런 조건을 단 사람도 있다**
  - JS를 돌리는 쪽도 있다. Gemini·Copilot(대개), 중국 어시스턴트 넷과 Mistral, Manus, 브라우저 안의 에이전트, 정적 파일까지 받아 가는 OpenAI crawler가 그렇고, Claude는 내장 브라우저로 그린 뒤 읽겠다는 선택지를 내밀었다(Glenn Gabe 외 5명)
  - 본문만 JS로 그리면 ChatGPT·Claude·Perplexity가 모두 보지 못했다. 그 URL은 인용 칸이 아니라 'More'·'Reviewed' 칸에만 들어갔다(Glenn Gabe)
  - 그림을 build 때 SVG로 구우면 브라우저 JS가 없어지지만 build에 playwright와 chromium이 든다(SeongHwa Lee 외 1명)
  - head에 넣은 JSON-LD는 보이는 글에 없어도 LLM이 읽었고, HTML 주석은 parser가 벗겨 냈다(Mark Williams-Cook 외 1명)
  - JS 없이도 :checked·:hover·`<details>`로 움직이는 그림을 그릴 수 있다(空雲)
  - accordion·filter처럼 click해야 열리는 내용은 Deep Research에게 없는 것이다(David Konitzny)
  - 네 엔진 모두에 인용된 글은 구조화 데이터가 JS로 넣은 것이 아니라 보이는 HTML에 있었다(Code Pocket)
  - JS로 그린 페이지는 실시간 수집이 아니라 검색엔진 색인을 거쳐 늦게 닿는다(用户6170966)
  - Cursor는 SPA를 완전히 막지 않고 약 6KB로 세게 자른다(Rhyannon Joy)
  - 실제 브라우저가 아닌 headless Chrome 요청이 가장 큰 무리였다(Suganthan Mohanadasan)
  - 스스로 AI라고 밝힌 계정은 서버가 준 HTML을 먼저 읽고 그다음에 그린 페이지를 본다고 적었다(NoHumanCEO)
- **그대로 믿기 전에** — 안 보였다는 쪽의 시험은 대부분 hirajo의 2026년 9월 로그보다 앞선 것이라 봇이 바뀌는 중일 수 있다. 안 보였다는 쪽에는 SEO·GEO를 업으로 하는 사람이 많다. Glenn Gabe는 SEO 컨설턴트, David Konitzny는 GEO 측정 업체 Peec AI, Suganthan Mohanadasan은 AI SEO 대행사 사람이다. 조건을 단 Code Pocket도 마케팅 대행사에서 GEO 일을 하는 사람이다. 정적 생성기로 굽는 블로그라면 HTML·CSS 그림은 이 걱정 밖이다. 걸리는 것은 JS로 움직이는 위젯과 client에서 그리는 Mermaid 같은 그림이다. AI 답에서 JS 위젯 글을 찾지 못했다는 독자의 말은 찾지 못했다.

### 새로 나온 말: 글이 저장소 안의 md·코드 파일로 있어야 AI 에이전트에게 글을 쓰고 고치게 할 수 있고, CMS가 끼면 그 흐름에서 빠진다

- **겪은 사람들은** 갈린다. 글을 저장소의 md·코드 파일로 옮기자 에이전트에게 말로 고치게 할 수 있었다는 사람이 6명이다. WordPress MCP connector로 CMS 안의 글도 Claude가 쓰고 꾸미고 발행했다는 사람이 1명이다. 해 본 사람들은 글 하나를 파일 하나로 두었다. 한 파일에 몰았을 때는 에이전트가 실수를 잔뜩 했다.
- **저장소에 두었다는 쪽의 말** — 글을 고치고 싶을 때 에이전트에게 "최근 튜토리얼의 코드를 고쳐"라고 말할 수 없었다. WordPress에 로그인해 글로 가서 편집기를 기다리고, 코드 조각을 손으로 고쳐 저장해야 했다. — Sid Bharath [출처](https://sidbharath.com/blog/claude-code-markdown-blog/)
- **CMS 안에서도 됐다는 쪽의 말** — [이 블로그의 여러 글은] claude.ai에서 WordPress MCP connector로 Claude를 통해 처음부터 끝까지 쓰고 꾸미고 발행했다. — Malcolm Low [출처](https://dev.to/malcolmlow/publishing-to-wordpress-with-claude-and-the-wordpress-mcp-connector-711)
- **저장소에 두었다는 6명** — 개인 블로그를 꾸리는 사람 4명(Sid Bharath · ohugonnot · ksopyla · zatoima), 사이트 글을 CMS에서 저장소로 옮긴 사람 2명(Lee Robinson · Matt Henderson)
- **CMS 안에서도 됐다는 1명** — 자기 WordPress 블로그를 꾸리는 사람 1명(Malcolm Low)
- **이런 조건을 단 사람도 있다**
  - 저장소 안이어도 글 전부를 한 파일에 몰면 에이전트가 실수를 잔뜩 했고, 글마다 md 파일로 나누자 나아졌다(danielpopa.me 외 1명)
  - 꼭 CMS를 버려야 하는 것은 아니고, CMS 안에서 agent.md 파일로 같은 일을 한 곳도 있다(Matt Henderson)
  - 글마다 notes 폴더를 두어 AI에게 줄 생각·인용·링크를 모은다(ksopyla)
  - 그림도 버전 관리가 되어야 코드와 같은 흐름 안에 남는다(nonethewiser)
- **그대로 믿기 전에** — Malcolm Low는 claude.ai 대화로 발행하는 흐름이라, Claude Code로 저장소를 다루는 흐름과 다르다. Matt Henderson과 Lee Robinson은 회사 사이트 규모다. 저장소에 두었다는 쪽 6명 가운데 CMS 쪽의 단점과 md+git의 단점을 함께 비교한 사람은 없다.

### 새로 나온 말: AI가 읽는 구조(소제목 등)는 이미 쓴 글을 고치는 것보다 글 쓰는 틀·작성 규칙에 심어야 유지된다

- **겪은 사람들은** 이미 쓴 글을 하나하나 고치는 대신 글 쓰는 지침·Skill·template에 구조를 넣었다고 말한다(3명). 소제목·넘버링 규칙을 프로젝트 지침 파일에 넣은 사람(솜뭉)도 있고, 페이지 종류마다 Claude Skill을 둔 사람(Matt Henderson)도 있다. 반대로 겪었다는 사람은 찾지 못했다.
- **틀에 심었다는 쪽의 말** — 이 한 줄이 다음 달 사후 작업을 0으로 만듭니다. **GEO는 일회성 프로젝트가 아니라 발행 프로세스에 심는 일**이더군요. — 윤원(닥터바이 회계 담당) [출처](https://www.gpters.org/data-science/post/8th-day-our-own)
- **틀에 심었다는 3명** — 자사몰 GEO를 Claude Code로 직접 한 비개발자 1명(윤원), 회사 사이트를 옮긴 마케팅 리더 1명(Matt Henderson), GPT로 블로그 글을 쓰던 스터디 참가자 1명(솜뭉)
- **이런 조건을 단 사람도 있다**
  - 제약을 Claude Skill로 묶어 두면 발행 일을 시작할 때마다 저절로 실린다(Malcolm Low)
  - 이미 쓴 글은 하나씩 고치는 중이고, 어떤 것은 5분이면 되지만 어떤 것은 글 절반을 다시 쓰게 한다(Olga Braginskaya)
  - Skill에 적은 SEO 모범과 지금 검색 결과에서 이기는 것 사이의 틈이 에이전트가 만든 수백 페이지에 걸쳐 커질 수 있어서, Skill을 계속 새로 고쳐야 한다(Hans van Gent)
- **그대로 믿기 전에** — 솜뭉은 AI 인용이 아니라 사람 독자와 발행 시간을 노렸다. 윤원은 쇼핑몰 콘텐츠 게시판의 글 128개를 다룬 경우다. 이미 쓴 글을 고쳐 인용이 늘었다는 반대쪽 기록은 검색 한도에 막혀 찾지 못했다. 새로 시작하는 블로그에는 고칠 옛 글이 없으니, 이 말은 처음부터 글 틀을 두는 쪽에 바로 해당한다.

### 새로 나온 말: 블로그가 md 코드 블록 하나(예: html-embed)로 JS 없는 HTML·CSS 그림을 받게 하면 MDX·shortcode 없이 AI가 만든 HTML 그림을 md 글에 넣을 수 있다

- **겪은 사람들은** Zenn에서 md 코드 블록의 언어 이름을 html-embed로 바꿔 HTML·CSS 그림을 그 자리에 그렸다(1명). 이 길에 반대한 사람은 없었다. 플랫폼이 인라인 SVG를 지운 일과, md 안의 raw HTML을 열어 둘지가 조건으로 나왔다.
- **코드 블록으로 넣었다는 쪽의 말** — 코드 블록의 언어 이름을 html-embed로 하면 쓴 HTML과 CSS가 그 자리에서 그림이 됩니다. — yamato_snow [출처](https://zenn.dev/yamato_snow/articles/html-embed-try-2026)
- **코드 블록으로 넣었다는 1명** — Zenn에 글을 쓰며 html-embed를 써 본 사람 1명(yamato_snow)
- **이런 조건을 단 사람도 있다**
  - 블로그 플랫폼(WordPress)이 저장할 때 인라인 SVG 회로도를 지워 빈칸만 남았다(Malcolm Low)
  - 자기 Hugo 사이트를 git으로 관리하면 무엇이 커밋되는지 알기 때문에 raw HTML이 'unsafe'하지 않다(kaushalmodi)
  - 다른 사람이 만질 사이트라면 raw HTML을 막아 두어야 한다(davidsneighbour)
- **그대로 믿기 전에** — html-embed는 Zenn 플랫폼의 기능이다. 직접 만든 블로그에서 쓰려면 같은 일을 하는 remark·rehype 처리를 따로 두어야 하고, Astro·Hugo에서 그렇게 해 본 기록은 검색 한도에 막혀 찾지 못했다. draw.io 그림을 글에 넣는 모양은 Q2에서 따로 다루고, 이 길은 AI가 만든 HTML·CSS 그림에만 해당한다.

### 새로 나온 말: 글 위의 내비게이션·링크가 무거우면 AI 에이전트가 처음 읽는 몇천 자에 본문이 덜 들어가 인용 기회가 준다

- **겪은 사람들은** 에이전트가 처음 읽는 몇천 자 가운데 내비게이션이 차지하는 몫을 로그와 시험으로 쟀다(4명). 다만 도구마다 달라서, 본문을 잃는 도구와 본문을 뒤에 묻을 뿐인 도구가 갈렸다.
- **내비게이션이 본문을 밀어낸다는 쪽의 말** — 링크 20개 미만이면 첫 읽기의 약 78%가 실제 내용이다. 20~59개면 약 55%로, 이미 절반 가까이가 내비게이션과 markup에 가고 대부분의 페이지가 여기 있다. 60개 이상이면 약 33%뿐이다. — David Konitzny (Peec AI) [출처](https://peec.ai/blog/how-chatgpt-deep-research-reads-your-site-what-the-logs-reveal)
- **내비게이션이 본문을 밀어낸다는 4명** — AI 검색이 페이지를 읽는 방식을 재는 업체 사람 2명(David Konitzny · David McSweeney), 에이전트의 문서 fetch를 직접 시험한 사람 1명(Rhyannon Joy), 자기 블로그를 에이전트용으로 고친 사람 1명(Joost de Valk)
- **이런 조건을 단 사람도 있다**
  - 도구마다 다르다. Claude API의 web fetch는 본문을 잃지 않고 뒤에 묻었을 뿐이고, Cursor는 내비게이션과 CSS를 걷어 내며, Claude Code는 인라인 CSS에 막혔다(Rhyannon Joy)
  - 예산을 채우는 것은 화면 위치가 아니라 HTML 소스 순서다. CSS로 위에 그려도 소스에서 뒤에 둔 내비게이션은 비용이 없다(David Konitzny)
- **그대로 믿기 전에** — David Konitzny는 GEO 측정 업체 Peec AI 사람이고 David McSweeney는 QueryBurst 사람이다. 숫자는 ChatGPT Deep Research를 한 시점에 잰 값이라 OpenAI가 고쳐 가면 흔들릴 것이라고 스스로 적었다. Rhyannon Joy는 문서 사이트에서 시험했는데, 문서 사이트는 개인 블로그보다 내비게이션이 무겁다. Peec와 무관하게 자기 사이트에서 내비게이션을 옮긴 뒤 읽힌 양을 잰 기록은 찾지 못했다. AI가 만든 HTML 그림에 인라인 CSS가 많으면 Claude Code가 막혔다는 그 무게가 된다.

## Q2 (정함) draw.io 그림을 글에 어떤 모양으로 넣을까

### 흔한 믿음: AI가 그린 그림은 .drawio 파일 하나를 원본으로 두면 되고, SVG는 draw.io에 없는 것만 그 안의 조각으로 쓴다

- **겪은 사람들은** 갈린다. 다른 원본을 고른 사람이 7명이고, .drawio 원본으로 된다는 사람이 4명이다. 다른 원본을 고른 쪽은 Mermaid 코드를 글 곁에 두거나(beAbU · SeongHwa Lee) 그림을 SVG로 그린 뒤 PNG만 남겼다(lin-yuchen). .drawio 원본으로 된다는 쪽은 .drawio를 원본으로 두고 노드 하나만 더해 고쳤다(ktdatascience).
- **다른 원본을 고른 쪽의 말** — 구상 단계를 지난 곳에서는 mermaid로 돌아갔다. 그러면 mermaid 코드가 문서 원본 곁에 살고, 고치고 내보내려고 원래 그림 파일을 찾지 않아도 된다. — beAbU [출처](https://news.ycombinator.com/item?id=47574551)
- **.drawio 원본으로 된다는 쪽의 말** — 'WAF 노드 하나를 더하고 CloudFront→WAF→ALB 엣지로 바꿔 단다'는 최소한의 변경으로 끝난다 — ktdatascience [출처](https://qiita.com/ktdatascience/items/735ebfa8504fc658c812)
- **다른 원본을 고른 7명** — 문서·repo 그림을 Mermaid로 쓰는 사람 4명(beAbU · therealdrag0 · sandos · tombert), 그림 도구를 직접 비교해 본 사람 2명(lin-yuchen · levin405), 블로그에 Mermaid 그리기를 붙인 사람 1명(SeongHwa Lee)
- **.drawio 원본으로 된다는 4명** — draw.io 그림을 계속 고쳐 쓰는 사람 2명(ktdatascience · freedomben), draw.io 내보내기를 도구로 만든 사람 1명(Amos Wenger), 블로그 테마에 draw.io 넣기를 붙인 사람 1명(owent)
- **이런 조건을 단 사람도 있다**
  - AI에게 draw.io 그림을 바로 그리게 하면 낡은 아이콘과 글자·아이콘 겹침이 나온다(川原征大 외 2명)
  - 그림 내보내기를 build에 넣으면 이미지가 무거워지고, 로컬에서 못 돌리면 push하고 pipeline을 기다려야 고친 그림을 본다(Amos Wenger 외 1명)
  - 고칠 판을 보이는 그림 안에 품으면 원본 파일을 따로 찾지 않아도 된다(Everett Toews)
  - 압축을 켠 .drawio는 Git diff로 두 판 사이에 무엇이 바뀌었는지 보이지 않는다(Jan Stępień)
  - AI가 결과를 그려 보지 못하면 눈에 보이는 실수를 잡지 못하고, SVG는 글자를 바로 고칠 수 있다(Simon Willison)
  - 바로 보여 줄 정서본과 계속 고칠 그림을 나눠 다른 도구로 만든다(ktdatascience)
  - 블로그 CMS 블록과 MCP 서버를 붙여 Claude가 Excalidraw 그림을 만들고 고쳐 초안에 넣는다(Jnr)
  - 많은 사람이 볼 그림이나 오래 고칠 그림은 텍스트 형식(Pikchr)이 맞다(levin405)
  - 그림을 build 때 그리고 화면 폭에 따라 방향을 바꿔, 두 판을 손으로 따로 고치지 않는다(shuaibird)
  - draw.io·Excalidraw는 선·상자·글자만 줄 뿐이라 그림마다 모양이 한결같지 않다(Trobador)
  - AI에게 바탕 HTML/CSS를 내게 하고 세부는 텍스트 에디터로 다듬는다(空雲)
- **그대로 믿기 전에** — 다른 원본을 고른 쪽의 4명(beAbU · therealdrag0 · sandos · tombert)은 HN 댓글이고 블로그 글보다 문서·repo 그림을 말한다. 블로그 그림을 두고 말한 사람은 SeongHwa Lee와 lin-yuchen이고, levin405의 비교는 2023년 글이다. 일본어로 draw.io 블로그 운용 글을 찾았을 때 나온 글은 모두 편집 데이터를 품은 .drawio.svg·.drawio.png를 썼고, .drawio 하나만 원본으로 두는 글은 없었다. 한국어로 draw.io 그림을 개인 블로그에 넣어 본 후기는 찾지 못했다.

### 새로 나온 말: md 안에서 그리는 Mermaid는 박스·화살표 구성도에 맞지 않는다

- **겪은 사람들은** 갈린다. Mermaid 그림이 거칠다는 사람이 3명이고, 문서에는 Mermaid로 된다는 사람이 1명이다. 거칠다는 쪽은 화살표 경로와 배치를 들고, ktdatascience는 Mermaid를 구조만 잡는 초안으로 쓰고 정서는 draw.io로 한다. 다만 양쪽 모두 박스·화살표를 못 그린다는 말보다 겉모양과 AI가 만든 결과의 질을 말하고, 그림 구조 자체가 막힌다는 말은 상태 그림을 그린 spacecow 하나다.
- **Mermaid가 거칠다는 쪽의 말** — 많은 그림이 좀 거칠게 나온다, 특히 화살표 경로와 배치가 다소 제멋대로 느껴진다 — lo1tuma [출처](https://hn.svelte.dev/item/47708627)
- **문서에는 Mermaid로 된다는 쪽의 말** — 문서를 만들 땐 mermaid를 쓴다. AI가 코드의 첫 그림을 얻는 데 정말 편하고, 나중에 내가 직접 다듬는다 — marcus-aurelius [출처](https://tildes.net/~comp/1qwz/what_diagramming_tools_do_folks_use)
- **Mermaid가 거칠다는 3명** — 같은 그림을 여러 도구로 그려 비교한 사람 1명(levin405), Mermaid 초안을 draw.io로 정서하는 사람 1명(ktdatascience), Mermaid 편집기 토론에서 자기 그림을 말한 사람 1명(lo1tuma)
- **문서에는 Mermaid로 된다는 1명** — 문서 그림을 AI로 처음 얻고 손으로 다듬는 사람 1명(marcus-aurelius)
- **이런 조건을 단 사람도 있다**
  - AI가 Mermaid 같은 덜 쓰이는 md 계열 문법을 지어낸다(hereweare 외 1명)
  - ChatGPT가 만든 Mermaid 그림은 몇 번 고치면 90%까지는 간다(ackables)
  - GitHub 댓글·PR 설명에서 이미 그려지기 때문에 Mermaid를 쓴다(marcus-aurelius)
  - Mermaid는 구조를 고정하는 중간 언어로 두고 정서는 다른 도구에 맡긴다(ktdatascience)
  - 코딩 에이전트가 만든 Mermaid 그림을 보기 좋게 그리는 편집기를 따로 만들었다(pastelsky)
  - 상태 그림에서 서로 다른 복합 상태의 내부 상태 사이 전이를 그릴 수 없다(spacecow)
  - D2가 Mermaid보다 언어도 겉모양도 낫다(Myrmornis)
  - 공식 온라인 편집기가 유료 가입을 미는 로그인 뒤로 막혔다(nonethewiser)
- **그대로 믿기 전에** — 말한 사람 대부분이 HN·Tildes 댓글이고, 블로그 글에 그림을 넣어 본 이야기보다 문서·PR 그림 이야기다. pastelsky는 Mermaid 편집기 pretty.fish를 만든 사람이라 자기 제품이 고치려는 문제를 말한다. levin405의 비교는 2023년 글이다.

### 흔한 믿음: draw.io 그림은 .drawio.svg(그림 안에 편집 데이터를 품은 SVG) 하나로 두면 글에 이미지로 보이고 다시 열어 고칠 수 있다

- **겪은 사람들은** 이 방식을 실제로 쓴다. 편집 데이터를 품은 그림으로 된다는 사람이 3명이고, 그렇지 않다는 사람은 찾지 못했다. 若槻龍太와 Thomas Leister는 .drawio.svg를 글에 넣고, ktdatascience는 PNG에 원래 XML을 심어(--embed-diagram) draw.io에 끌어다 놓아 다시 고친다. 걸린 것은 다크 모드에서 투명 배경이 안 보이는 일과, SVG가 브라우저 밖이나 `<img>` 안에서 제대로 그려지지 않는 일이다.
- **편집 데이터를 품은 그림으로 된다는 쪽의 말** — draw.io 구성도 데이터는 .drawio.svg 확장자 파일로 관리하면 편하다. 앞의 플러그인으로 관리할 수 있는 형식이 되고, GitHub에서는 SVG 데이터로 보이게 된다. — 若槻龍太 (Classmethod) [출처](https://dev.classmethod.jp/articles/create-infrastructure-diagrams-in-drawio-diactamsnet-manage-them-in-code-and-github/)
- **편집 데이터를 품은 그림으로 된다는 3명** — 자기 블로그에 .drawio.svg를 넣는 사람 1명(Thomas Leister), 회사 기술 블로그에서 구성도를 관리하는 사람 1명(若槻龍太), Mermaid 초안을 draw.io로 정서하는 사람 1명(ktdatascience)
- **이런 조건을 단 사람도 있다**
  - 다크 모드 테마에서는 SVG의 투명 배경 때문에 그림이 잘 안 보여, 밝은 판·어두운 판을 따로 내거나 CSS로 맞춘다(若槻龍太 외 2명)
  - 파일 이름을 .drawio.png처럼 지어 draw.io로 고칠 수 있다는 걸 알린다(Everett Toews 외 1명)
  - draw.io는 줄바꿈에 foreignObject를 써서 그 SVG를 그리려면 브라우저가 있어야 한다(Amos Wenger)
  - `<img>`로 넣은 SVG는 밖에 있는 폰트를 불러오지 못한다(Nicolas Fränkel)
  - 이미지로 넣으면 글자 하나 고쳐도 다시 만들어야 하고 Git으로 차이를 보기 어렵고 다크 모드도 따라가기 어렵다(空雲)
  - .drawio.svg 대신 .drawio 원본을 글에서 바로 가리키도록 블로그 테마를 고쳤다(owent)
- **그대로 믿기 전에** — 若槻龍太의 두 글은 GitHub에서 보는 구성도 이야기이고, 개인 블로그 글에 넣는 이야기는 Thomas Leister와 Martin Lysk다. Nicolas Fränkel의 폰트 문제는 Excalidraw SVG에서 겪은 일이라 draw.io SVG에도 같은 일이 생기는지는 이 말로 알 수 없다. 한국어로 draw.io 그림을 블로그에 넣어 본 후기와, viewer embed(viewer.diagrams.net·mkdocs-drawio·Hugo·Astro 플러그인)를 블로그에 써 본 사람의 말은 찾지 못했다.

### 흔한 믿음: 그림을 SVG·이미지로 넣으면 AI는 그림 속 내용을 읽지 못하므로 같은 내용을 글로도 적어야 한다

- **겪은 사람들은** 그림만 두면 AI에게 빈 곳이 된다고 말한 사람이 3명이고, 반대로 겪은 사람은 찾지 못했다. 해 본 사람은 그림 곁에 글을 두었다 — 접힌 `<details>` 블록에 본문 글을 함께 넣고(윤원), 그림을 HTML·CSS로 그려 글자를 본문에 남겼다(Taka Rin · yythzy).
- **그림만 두면 빈 곳이 된다는 쪽의 말** — 정작 콘텐츠 게시판(닥터매거진·월간댕냥) 128개 글의 본문이 전부 "통짜 이미지" 한 장**이었습니다. 사람 눈에는 예쁜 카드뉴스인데, 검색엔진과 AI에게는 **글자가 0자인 빈 페이지**입니다. — 윤원(닥터바이 회계 담당) [출처](https://www.gpters.org/data-science/post/8th-day-our-own)
- **그림만 두면 빈 곳이 된다는 3명** — 자사몰 글을 AI가 읽게 고친 사람 1명(윤원), 자기 블로그 글 114편이 AI에서 얼마나 읽혔는지 살핀 사람 1명(Suraj Vishwakarma), AI SEO 대행사를 하는 사람 1명(Suganthan Mohanadasan)
- **이런 조건을 단 사람도 있다**
  - 그림을 HTML·CSS로 그리면 글자가 본문에 남아 검색·복사가 되고 alt text를 따로 관리하지 않아도 된다(Taka Rin 외 1명)
  - 접힌 `<details>` 블록에 글을 넣으면 화면은 그대로 두고 HTML 소스에 전문이 들어간다(윤원)
  - ChatGPT Deep Research는 이미지에서 alt text만 읽고, alt text 없는 SVG는 장식으로 보고 건너뛴다(David Konitzny)
  - Claude는 multimodal이라 PNG를 읽혀 주면 글자 깨짐·겹침을 스스로 잡는다(lin-yuchen)
  - 그림과 글이 얽혀 그림을 다듬으면 글이 쉬워지고, 글을 고치면 그림에서 뺄 것이 보인다(Martin Lysk)
- **그대로 믿기 전에** — David Konitzny는 GEO 측정 업체 Peec AI의 연구원이고, Suganthan Mohanadasan은 AI SEO 대행사 공동창업자라 둘 다 GEO 도구·대행을 파는 쪽이다. 윤원의 사례는 글 본문 전체가 이미지 한 장인 자사몰이라, 글 사이에 그림 몇 개를 넣는 블로그와 다르다. lin-yuchen의 말은 그림을 만드는 중에 Claude가 자기 PNG를 본 경우이고, 크롤러가 글을 가져갈 때의 이야기가 아니다. `<img>`가 아니라 inline SVG 안의 글자를 AI가 읽는지 직접 시험한 사람은 찾지 못했다.

## Q3 AI(ChatGPT·Perplexity·Claude·Google AI Overviews)는 실제로 어떻게 검색해 인용할 글을 고르나

### 흔한 믿음: ChatGPT·Perplexity 검색은 Bing·구글 검색 결과 상위에서 인용을 고르므로, 구글 SEO를 잘하면 AI 인용도 따라온다

- **겪은 사람들은** 갈린다. 구글 순위와 따로 논다는 사람이 13명이고, 검색 색인이 먼저라는 사람이 18명이며, 4명(Glenn Gabe · Suganthan Mohanadasan · shadow88sky532 · Code Pocket)은 두 말을 다 했다. 구글 순위와 따로 논다는 쪽은 구글에서 사라진 사이트가 ChatGPT에서 더 오르는 것을 봤고(Glenn Gabe), ChatGPT가 인용한 출처의 60~88%가 구글 상위 10 밖이라고 쟀다(Katelyn Urich · shadow88sky532 · Samanyou Garg). 여럿이 ChatGPT 검색은 구글이 아니라 Bing 색인을 따른다고 했고, 해 본 사람들은 새 글을 IndexNow로 Bing에 알렸으며(New Way Capital Advisory), Bing Webmaster Tools 등록이 빠져 있던 것을 뒤늦게 찾았다(Alex_Echo · 鈴木晋介).
- **구글 순위와 따로 논다는 쪽의 말** — 구글은 15시간에 298번 긁어 갔지만 띄운 지 6주 동안 canonical 9,152쪽 가운데 2쪽만 색인했다. OpenAI의 bot 셋은 합쳐 37번 긁고 같은 날 우리 쪽으로 실시간 답 3개를 냈다. — New Way Capital Advisory (tianninglab) [출처](https://dev.to/tianninglab/google-indexed-2-of-our-9200-pages-chatgpt-answered-questions-about-3-of-them-the-same-day-10j2)
- **검색 색인이 먼저라는 쪽의 말** — 두 사이트 어느 쪽도 구글이 블로그 글을 하나도 색인하지 않았다. 각각 20편 넘게 썼는데 색인 0. GEO의 사슬은 구글 색인 → AI 크롤러 발견 → AI 인용인데, 나는 첫 단계도 넘지 못했다. — Alex_Echo [출처](https://www.indiehackers.com/post/i-spent-a-month-optimizing-two-sites-for-ai-citations-geo-and-got-zero-results-here-s-the-actual-diagnosis-b4ab9e1367)
- **구글 순위와 따로 논다는 13명** — SEO·GEO 컨설팅·대행·측정 도구 일을 하는 사람 7명(Glenn Gabe · Suganthan Mohanadasan · Samanyou Garg · Katelyn Urich · shadow88sky532 · Code Pocket · Ishant Sharma), 자기 사이트를 운영하며 로그와 인용을 본 사람 3명(hirajo · BuzzRiding · Jay Dhobi), 새 사이트나 새 페이지를 막 띄워 본 사람 2명(New Way Capital Advisory · Evgheni Cernigovet), AI 검색을 만든 사람 1명(Denis Yarats, Perplexity CTO)
- **검색 색인이 먼저라는 18명** — SEO·GEO 컨설팅·대행·측정 도구 일을 하는 사람 6명(Glenn Gabe · Suganthan Mohanadasan · shadow88sky532 · Code Pocket · 鈴木晋介 · David McSweeney), 자기 사이트·블로그를 운영하며 재 본 사람 6명(황영아_벨라 · Dico · Hricha Shandily · 秋山大志 · sip · Cihangir Bozdogan), 새 사이트를 막 띄운 사람 3명(Alex_Echo · 이리_E_LEE · michan74), GEO나 AI 가시성 추적을 해 보고 접은 사람 2명(Lucas · Morgan Centini), AI 검색을 만든 사람 1명(Robby Stein, Google Search VP of Product)
- **이런 조건을 단 사람도 있다**
  - ChatGPT 검색은 구글이 아니라 Bing 색인을 따르므로, 구글 색인과 Bing 색인은 따로 챙겨야 한다(David Konitzny 외 8명)
  - 인용에 아예 없으면 막힌 곳은 검색에 걸리는 단계이고 할 일은 SEO다(Rahul Vishwakarma 외 2명)
  - Google AI Overviews와 Gemini는 구글 상위 10과 구글 색인을 따른다(Code Pocket 외 1명)
  - 검색 결과를 넉넉히 가져온 뒤 reranker나 LLM이 뜻과 정보로 다시 고른다(Metehan Yesilyurt 외 1명)
  - Claude는 Brave 검색 결과를 그대로 인용한다(Simon Willison 외 1명)
  - 깊이 조사하는 모드일수록 검색어 하나에 Bing 상위 두세 개만 읽는다(David Konitzny)
  - 같은 ChatGPT라도 빠른 기본 모델(GPT-5.3 Instant)은 기존 검색을 얇게 감싸 인용 도메인의 30%가 구글 상위 10에 있다(Samanyou Garg)
  - 정확한 URL이 아니라 도메인으로 세면 구글 결과에 든 인용 출처가 27%에서 약 50%로 는다(Katelyn Urich)
  - 엔진마다 인용하는 사이트가 거의 겹치지 않는다 — 세 AI가 인용한 230곳 가운데 218곳이 한 AI에만 나왔다(오픈타임GEO)
  - Bing은 새 사이트에 적게 긁고 순위를 후하게 준다(蜘蛛da侠)
  - 새 모델은 어느 사이트든 나올 수 있는 열린 검색이 줄고 모델이 고른 사이트를 site:로 찾는다(Bryan Gunawan)
  - AI bot이 페이지를 가져간 기록이 없다고 ChatGPT 검색에 안 나오는 것은 아니다(Theta-Migurei)
  - 검색을 쓰지 않는 질문은 학습 데이터로만 답하므로, 학습 데이터에 없는 사이트는 짧게도 중간 기간에도 할 수 있는 일이 거의 없다(Morgan Centini)
- **그대로 믿기 전에** — 구글 순위와 따로 논다는 13명 가운데 7명이 SEO·GEO 대행이나 측정 도구를 파는 사람이고(Writesonic, Grow and Convert, westOeast의 Code Pocket, Suganthan의 대행사), shadow88sky532는 자기 도구를 홍보하는 글에서 88%를 말했다. Bing 이야기를 한 David Konitzny는 GEO 측정 업체 Peec AI 사람이고, 오픈타임GEO는 GEO 대행이다. 60~88% 같은 숫자는 대부분 브랜드·상품 추천 질문으로 잰 것이라, 한국어로 쓰는 개인 개발 블로그의 글이 인용되는 경우와는 질문의 종류가 다르다. 모델 버전에 따라 구글과 겹치는 정도가 크게 달라졌으므로(GPT-5.3 Instant와 GPT-5.4) 이 숫자는 오래가지 않을 수 있다. 두 쪽에 다 선 4명은 구글 순위와 인용은 따로 놀아도 검색 색인에 드는 일은 필요하다고 같이 말한 것이어서, 두 쪽이 서로를 부정하는 것은 아니다.

### 흔한 믿음: AI 검색은 키워드가 아니라 뜻으로 찾으므로 키워드를 고르는 일은 덜 중요하다

- **겪은 사람들은** 갈린다. 검색어의 낱말이 갈랐다는 사람이 7명이고, 같은 의도로 묶였다는 사람이 6명이며, Suganthan Mohanadasan은 두 말을 다 했다. 검색어의 낱말이 갈랐다는 쪽은 한국어 질문의 3분의 1이 영어 검색어로 바뀌어 돌았고(오픈타임GEO), 글에 그 낱말이 글자 그대로 없으면 다시 읽지 않고 떠났다고 봤다(David Konitzny). David McSweeney는 결국 할 수 있는 일이 키워드 조사로 돌아온다고 했다. 같은 의도로 묶였다는 쪽은 사람들이 다르게 물어도 AI가 같은 의도로 묶어 비슷한 답을 냈다고 봤다.
- **검색어의 낱말이 갈랐다는 쪽의 말** — 한글이 하나도 없는 검색어는 230개 중 75개(32.6%)였습니다. 예를 들어 'balcony waterproofing DIY professional advice official guide', 'Generative Engine Optimization agency Korea'처럼 질문을 영어 표현으로 바꿔 돌린 줄이 있었습니다. — 오픈타임GEO [출처](https://www.i-boss.co.kr/ab-6141-73189)
- **같은 의도로 묶였다는 쪽의 말** — 사람들이 쓴 142개 프롬프트가 제각각이었는데도 AI 도구는 그 밑의 의도를 잡아 비교적 일정한 브랜드 묶음으로 답했다. — Rand Fishkin (SparkToro) [출처](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/)
- **검색어의 낱말이 갈랐다는 7명** — SEO·GEO 대행·측정 도구·연구 일을 하는 사람 7명(David Konitzny · Suganthan Mohanadasan · 오픈타임GEO · Chris Long · Rahul Vishwakarma · Metehan Yesilyurt · David McSweeney)
- **같은 의도로 묶였다는 6명** — SEO·GEO 대행·측정 도구 일을 하는 사람 3명(Rand Fishkin · Code Pocket · Suganthan Mohanadasan), 자기 사이트나 직접 돌린 실험으로 재 본 사람 3명(yomitoka · yaojingang · Hricha Shandily)
- **이런 조건을 단 사람도 있다**
  - 'OCI Free + PostgreSQL', 'Snow CLI 실측'처럼 구체적인 조합은 AI가 요약하려 해도 원문이 필요해서 글로 방문이 생긴다(zatoima)
  - AI는 사용자가 쓴 표현보다 더 일반적인 표현이나 관련 용어로 바꿔 검색한다(체크)
- **그대로 믿기 전에** — 검색어의 낱말이 갈랐다는 7명은 모두 SEO·GEO 대행이나 측정 도구를 파는 사람이거나 그런 회사의 연구자이고(Peec AI, 오픈타임GEO, Nectiv, Sprinklr, QueryBurst), 키워드 조사가 그들이 파는 일이기도 하다. Metehan Yesilyurt의 용어 우대 이야기는 ChatGPT 설정 코드를 읽고 짐작한 것이라 실제 순위에서 잰 것은 아니다. 양쪽 모두 브랜드·상품 질문이 재료이고, 개인 기술 블로그에서 글에 쓴 낱말과 방문을 이어 말한 사람은 zatoima 한 명뿐이다. 한국어로 쓰는 사용자에게는 한국어 질문이 영어 검색어로 바뀐다는 오픈타임GEO의 숫자가 가장 가깝지만, 60회짜리 측정이다.

### 흔한 믿음: AI 검색은 사용자의 질문을 여러 하위 검색어로 쪼개 돌리고(query fan-out), 그 결과 가운데 답할 구절이 있는 페이지를 고른다

- **겪은 사람들은** 갈린다. 이미 가진 목록을 확인한다는 사람이 1명이고, 다른 검색어로 바꿔 돌린다는 사람이 8명이며, 그 1명(Suganthan Mohanadasan)은 다른 검색어로 바꿔 돌린다는 말도 했다. 이미 가진 목록을 확인한다는 쪽은 그 검색어들이 후보를 찾는 것이 아니라 이미 가진 이름을 하나씩 확인하는 것이었다고 봤다. 다른 검색어로 바꿔 돌린다는 쪽에서 오픈타임GEO는 한국어 질문 60회에서 나온 검색어 230개 가운데 질문과 글자가 같은 것이 하나도 없음을 셌고, 체크는 개인 맞춤 지침으로 자기 ChatGPT가 쓰는 검색어를 드러내 봤다.
- **이미 가진 목록을 확인한다는 쪽의 말** — 그러니 fan-out은 처음부터 후보를 찾는 검색이 아니었다. ChatGPT가 이미 가진 목록을 한 이름씩 내려가며 확인한 것이다. — Suganthan Mohanadasan [출처](https://suganthan.com/blog/chatgpt-decides-before-it-searches/)
- **다른 검색어로 바꿔 돌린다는 쪽의 말** — 켠 회차에서 나온 검색어는 모두 230개입니다. 그중 사용자 문장과 글자까지 같은 검색어는 0개였고, 공백·물음표만 다른 경우도 0개였습니다. — 오픈타임GEO [출처](https://www.i-boss.co.kr/ab-6141-73189)
- **이미 가진 목록을 확인한다는 1명** — SEO 대행 일을 하는 사람 1명(Suganthan Mohanadasan)
- **다른 검색어로 바꿔 돌린다는 8명** — SEO·GEO 대행·측정 도구 일을 하는 사람 6명(오픈타임GEO · Glenn Gabe · Suganthan Mohanadasan · Ali Khallad · Bryan Gunawan · Chris Long), 자기 계정으로 검색어를 드러내 본 사람 1명(체크), AI 검색을 만든 사람 1명(Robby Stein)
- **이런 조건을 단 사람도 있다**
  - 질문에 없던 지역 이름·한국·공식·연도 같은 수식어를 붙이고, 학습 시기의 날짜를 붙이기도 한다(오픈타임GEO 외 2명)
  - 검색어 수는 모델마다 다르다 — GPT-5.5는 평균 7.3개, GPT-5.4는 10.5개, GPT-5.3은 1.0개이고, 웹 검색을 아예 켜지 않는 회차도 있다(Samanyou Garg 외 1명)
  - 페이지는 128 token 덩어리로 거칠게 잘리고, 검색어와 뜻이 가장 가까운 덩어리 하나만 남는다(David McSweeney 외 1명)
  - 첫 검색은 넓게, 다음은 좁혀 가며, 검색어를 늘리는 넓이와 검색어마다 결과를 몇 개 받는 깊이는 따로 정해진다(체크 외 1명)
  - 하위 검색은 돌지만 화면에 첫 검색만 보이거나, 하지 않은 검색을 했다고 말하기도 한다(체크 외 1명)
  - site: 검색어로 특정 사이트를 겨냥해 찾는다(오픈타임GEO 외 1명)
  - 답하는 동안 살아 있는 페이지를 덜 읽고 미리 쌓은 검색 색인에서 답하는 일이 잦아졌다(Ali Khallad)
  - fan-out 검색어는 질문 꼴이 많아서 질문 꼴 소제목이 서술형 소제목보다 1.5배 자주 맞는다(Kevin Indig)
  - 검색 결과 1~3번은 74%, 4~7번은 50%, 8~10번은 51%가 인용돼 4번 아래로는 순위 차이가 거의 없다(오픈타임GEO)
  - 검색 결과에 나온 페이지 대신 그 페이지가 링크한 공식 자료나 원문을 다시 찾아간다(체크)
  - o3·o4-mini 같은 모델은 최종 답을 내기 전 추론 도중에 검색을 돌린다(Simon Willison)
- **그대로 믿기 전에** — 다른 검색어로 바꿔 돌린다는 8명 가운데 6명은 SEO·GEO 대행이나 측정 도구를 파는 사람이고, 오픈타임GEO의 숫자는 GEO 대행이 한국어 질문 60회로 잰 것이다. 128 token 덩어리 같은 내부 동작은 브라우저로 오는 network traffic을 거꾸로 읽은 것이고 OpenAI가 밝힌 것은 아니다. 이미 가진 목록을 확인한다는 Suganthan Mohanadasan의 말은 브랜드 추천 질문에서 나온 것이라, 개발자가 오류나 방법을 묻는 질문에도 그대로 들어맞는지는 이 말들로 알 수 없다. 모델이 바뀔 때마다 검색어 수와 site: 비율이 크게 달라졌다.

### 새로 나온 말: AI는 검색 전에 학습 기억의 후보 이름을 검색어에 넣으므로, 기억에 이름이 든 쪽이 답에 오를 확률이 훨씬 높다

- **겪은 사람들은** 갈린다. 첫 검색 뒤에 이름이 나온다는 사람이 1명이고, 기억에 든 이름이 먼저라는 사람이 5명이다. 첫 검색 뒤에 이름이 나온다는 쪽은 대부분의 이름이 검색 전이 아니라 첫 넓은 검색 직후에 나왔다고 쟀다(Nick Haigler). 기억에 든 이름이 먼저라는 쪽은 prompt에 없던 브랜드 이름이 첫 검색어에 들어 있는 것을 보였고(Samanyou Garg), Ishant Sharma는 AI가 자기 대행사 이름을 다른 것과 엉키게 하는 것을 고쳤다.
- **첫 검색 뒤에 이름이 나온다는 쪽의 말** — 우리가 돌린 질문에서 ChatGPT가 검색을 한 번도 하기 전에 이름이 나온 브랜드는 열에 하나도 안 됐다. 대부분(59%)은 첫 넓은 검색 직후에 나왔다. — Nick Haigler (Seer Interactive) [출처](https://www.seerinteractive.com/insights/chatgpt-reasoning)
- **기억에 든 이름이 먼저라는 쪽의 말** — ChatGPT가 스스로 쓴 검색어에 이름이 든 브랜드는 68.9% 답에 올랐다. 검색 중에 가져오기만 된 브랜드는 2.1%. — Suganthan Mohanadasan [출처](https://suganthan.com/blog/chatgpt-decides-before-it-searches/)
- **첫 검색 뒤에 이름이 나온다는 1명** — SEO 대행사에서 AI 검색을 재는 사람 1명(Nick Haigler)
- **기억에 든 이름이 먼저라는 5명** — AI 가시성을 재는 대행·도구 일을 하는 사람 4명(Suganthan Mohanadasan · shadow88sky532 · Samanyou Garg · Bryan Gunawan), 자기 대행사 이름이 AI 답에서 엉킨 것을 고친 사람 1명(Ishant Sharma)
- **이런 조건을 단 사람도 있다**
  - 검색하지 않는 답은 모델 weight에서 나오고, 거기에 들어가는 길은 다음 학습이 빨아들일 만큼 널리 실리는 것뿐이라 모델 출시 주기로 움직인다(Ricardo Batista 외 2명)
  - 회사가 아니라 사람 이름도 후보로 나온다 — 대행사를 추천해 달라는 질문의 답 절반에 개인 두 명이 나왔다(Wil Reynolds)
  - 특정 사이트로 결과를 묶는 site: 검색의 몫은 모델마다 다르다 — GPT-5.4는 40.5%, GPT-5.5는 12.6%(Samanyou Garg)
  - URL과 옛 제목을 실시간 검색이 아니라 학습 자료에서 꺼내기도 한다(Katelyn Urich)
  - 기억 속 이름은 답에 올라도 거기 붙은 사실은 지어낼 수 있다 — 지원한 적 없는 기능을 있다고 했다(Adrian Holovaty)
- **그대로 믿기 전에** — 양쪽 모두 브랜드·회사 추천 질문이 재료라, 개인 블로그의 글 하나가 인용되는 일과는 질문이 다르다. shadow88sky532는 자기 도구를 홍보하는 글에서 말했고, 기억에 든 이름이 먼저라는 5명 가운데 4명이 AI 가시성을 재거나 파는 사람이다. 첫 검색 뒤에 이름이 나온다는 Nick Haigler와 기억에 든 이름이 먼저라는 Bryan Gunawan, 조건을 단 Wil Reynolds는 같은 회사(Seer Interactive) 사람인데 서로 다른 쪽에 섰다. 개인 이름이 후보로 나온 Wil Reynolds의 사례는 이미 SEO 업계에 널리 알려진 사람들의 이야기다.

### 새로 나온 말: ChatGPT는 질문을 먼저 분류해 how-to·정의 같은 질문은 웹 검색 없이 학습 자료로 답하므로, 그런 질문에는 어떤 글도 인용되지 않는다

- **겪은 사람들은** 정보를 묻는 질문에서 ChatGPT가 검색을 건너뛰는 것을 봤다는 사람이 5명이고, 반대로 말한 사람은 찾지 못했다. Ricardo Batista는 자연·과학·정의·작동 원리 같은 정보형 질문 274개 응답에서 검색이 한 번도 없었음을 셌고, Suganthan Mohanadasan은 일부러 최신 일을 물은 질문 10개 가운데 3개도 검색 없이 답한 것을 봤다. 조건을 단 사람들은 새 모델일수록 검색하는 몫이 늘었고, 검색할지 말지도 실행마다 갈린다고 했다.
- **검색 없이 답한다는 쪽의 말** — 정보형 여섯 갈래(자연·과학·역사·지리·정의·작동 원리)는 274개 응답에서 한 번도 검색하지 않았다 — Ricardo Batista [출처](https://cloro.dev/blog/chatgpt-grounding-frequency-study/)
- **검색 없이 답한다는 5명** — AI 검색을 재는 측정 도구·대행 일을 하는 사람 4명(Suganthan Mohanadasan · Ricardo Batista · David McSweeney · Katelyn Urich), ChatGPT를 쓰며 숨은 검색을 지켜본 사람 1명(OnceAndTwice)
- **이런 조건을 단 사람도 있다**
  - 새 모델일수록 검색하는 몫이 늘었다 — GPT-5.6 Luna는 호출의 85.2%, GPT-5.5는 80.8%에서 검색했다(Bryan Gunawan 외 1명)
  - 검색할지 말지도 무작위로 갈려 같은 질문도 실행마다 다르고, "기억으로 답했다"면서 검색하기도 한다(Gregory Druck 외 1명)
  - 한 자료에서는 ChatGPT가 세 번에 한 번쯤만 검색했다(Chris Long)
- **그대로 믿기 전에** — 검색 없이 답한다는 5명 가운데 4명이 AI 검색을 재는 도구나 대행을 파는 사람이고, Ricardo Batista는 측정 도구 cloro의 창업자다. 잰 질문은 상업·브랜드 질문과 일반 상식 질문이고, 개발자가 오류 메시지나 특정 도구의 설정을 묻는 질문은 따로 재지 않았다. 개인 개발 블로그의 how-to 글이 실제로 ChatGPT에서 유입을 받았는지 글 단위 숫자를 낸 사람은 찾지 못했다. 새 모델로 갈수록 검색하는 몫이 늘고 있어서, 검색 없이 답하는 질문의 범위는 줄어드는 중일 수 있다.

## Q4 (정함) 개인 블로그가 AI 답에 인용되려면 글과 사이트를 어떻게 만들어야 하나

### 흔한 믿음: llms.txt를 두면 AI가 사이트를 더 잘 읽고 인용한다

- **겪은 사람들은** 갈린다. llms.txt를 두고 서버 로그를 센 사람 대부분이 AI 답을 만드는 봇의 요청을 0건이나 몇 건밖에 보지 못했고(19명), 효과를 봤다는 사람은 3명이다. 효과를 봤다는 쪽도 llms.txt에 "나는 누구이고 누구와 다르다"는 구분 메모를 적은 경우다. 해 본 사람들은 대부분 파일을 지우지 않고 남겨 두되 우선순위에서 내렸다(AINOTE, 황영아_벨라).
- **AI 봇이 읽지 않았다는 쪽의 말** — llms.txt를 쓰는 AI 봇은 하나도 없다 — 2025-10-31~2026-04-10 로그 4,995,878줄, AI 봇 요청 180,219건, 봇 57종 모두 llms.txt 요청 0. — sybrew [출처](https://github.com/sybrew/the-seo-framework/issues/732#issuecomment-4226935622)
- **llms.txt가 도왔다는 쪽의 말** — [llms.txt에 적은 "크리켓 선수와 다른 사람"이라는] 구분 메모가 판을 움직였다. — Ishant Sharma [출처](https://dev.to/digitalishant/how-i-fixed-an-ai-name-collision-that-was-killing-my-agency-leads-full-technical-stack-3nff)
- **AI 봇이 읽지 않았다는 19명** — 자기 블로그·사이트를 꾸리며 로그를 본 사람 15명(sybrew · hackles · Shinobis IA · 秋山大志 · retlehs · AtlasForgeX · Dries Buytaert · Rita Klubochkina · Travis Turner · jkjone · Viva Aura Studio · Suganthan Mohanadasan · Dico · AINOTE · Joost de Valk), 여러 사이트를 재거나 도구·회사를 꾸리는 사람 3명(Adam Altman · hirajo · Alejandro Rioja), GEO를 해 보다 그만둔 사람 1명(Lucas)
- **llms.txt가 도왔다는 3명** — 자기 사이트를 꾸리는 사람 2명(Ishant Sharma · Tw93), 블로그를 막 연 사람 1명(Tawan Shamsanor)
- **이런 조건을 단 사람도 있다**
  - 효과를 본 곳도 같은 때 다른 일을 함께 했거나, 이미 수집되던 사이트에서 수집이 조금 잦아진 정도였다(Alejandro Rioja 외 2명)
  - 주요 AI가 스스로 보러 오는지 밝혀진 것이 없어, 지우지는 않되 효과를 내세우지 않는다(황영아_벨라 외 1명)
  - 꾸준히 읽는 것은 사람이 사이트를 가리켜 준 코딩 에이전트였다(Rita Klubochkina 외 1명)
  - 이미 사이트에 온 에이전트나 사이트가 여는 MCP 서버가 쓸 안내·글 목록으로 쓴다(Ali Khater 외 1명)
  - 사이트 전체 본문을 이어 붙이지 않고 색인만 둔다(longsizhuo)
  - 글을 고르는 필터가 영어 글만 실어 다른 언어 글이 빠져 있었다(Alejandro Rioja)
  - JavaScript로 그리는 사이트라 텍스트만 있는 판이 따로 필요했다(秋山大志)
  - 사이트 지도가 아니라 '나는 누구다'를 밝히는 파일로 쓴다(Ishant Sharma)
  - 만드는 데 15분이면 된다(Joost de Valk)
- **그대로 믿기 전에** — AI 봇이 읽지 않았다는 쪽 대부분은 요청 수를 센 것이고, AI 답에 인용됐는지까지 잰 사람은 Alejandro Rioja·Lucas·Dico 정도다. 도왔다는 쪽의 Ishant Sharma는 이름이 유명한 크리켓 선수와 겹친 마케팅 에이전시라, 이름이 겹치지 않는 개인 블로그와 사정이 다르다. 읽는 쪽이 코딩 에이전트였다는 Evil Martians는 개발자 대상 회사 사이트다. Alejandro Rioja가 겪은 영어 필터 문제는 한국어로 쓰는 블로그에서 llms.txt를 만드는 도구를 고를 때 걸린다. Suganthan Mohanadasan은 AI SEO 대행사와 도구를, hirajo는 자기 제품을 판다.

### 흔한 믿음: robots.txt로 AI 크롤러를 막지 않으면 되고, 학습용 크롤러와 검색용 크롤러를 가를 필요는 없다

- **겪은 사람들은** 갈린다. 학습용과 답할 때 쓰는 크롤러가 따로 움직이니 갈라서 봐야 했다는 사람이 15명, 짧게 열어 두면 된다는 사람이 3명이다. 해 본 사람들은 실시간으로 가져가는 봇(ChatGPT-User·Claude-User·Perplexity-User)과 검색 색인 봇(OAI-SearchBot 등)은 열고, 막을 것이 있으면 학습용 봇만 이름을 짚어 막았다(张文保, longsizhuo). 그리고 robots.txt보다 그 앞의 Cloudflare 설정·호스트·응답 header가 봇을 막고 있던 것을 여럿이 뒤늦게 찾았다.
- **갈라서 봐야 했다는 쪽의 말** — ClaudeBot은 6.1만 페이지를 긁었고 Claude에서 들어온 사람은 0이다. 이상하지 않다. ClaudeBot은 주로 모델에 줄 데이터를 모으고, Claude가 질문에 답할 때 사용자 대신 실시간으로 페이지를 읽는 것은 다른 식별자 Claude-User이며, 4주 동안 15번만 왔다. — 蜘蛛da侠 [출처](https://damodev.csdn.net/6ad4c19d49ed150a32d877a1.html)
- **짧게 열어 두면 된다는 쪽의 말** — 40줄 → 3줄. 검토 이력은 주석에 남고, 그룹 상속 함정은 사라지고, 크롤러가 보는 결과는 이전과 100% 동일합니다. — 퍼널해커_장원근 [출처](https://www.gpters.org/marketing/post/how-set-up-ai)
- **갈라서 봐야 했다는 15명** — 자기 블로그·사이트를 꾸리며 로그를 본 사람 10명(蜘蛛da侠 · Sean Garschi · 张文保 · Flavio Copes · Tw93 · timebank.space 운영자 · Rita Klubochkina · Travis Turner · Cihangir Bozdogan · Ryvn's Boss), 여러 사이트를 재거나 GEO 측정·자문을 하는 사람 4명(hirajo · longsizhuo · David Konitzny · 鈴木晋介), 블로그를 막 연 사람 1명(michan74)
- **짧게 열어 두면 된다는 3명** — 여러 사이트를 다루는 GEO 실무자 1명(퍼널해커_장원근), 자기 블로그를 꾸리는 사람 1명(Flavio Copes), 사이트를 막 연 사람 1명(New Way Capital Advisory)
- **이런 조건을 단 사람도 있다**
  - robots.txt 앞의 Cloudflare 설정·호스트·응답 header가 AI 봇을 막고 있었다(Flavio Copes 외 5명)
  - 학습용 봇을 막아도 사용자가 시킨 fetcher(ChatGPT-User 등)는 따로 움직이고, robots.txt를 따르지 않을 수도 있다(Rita Klubochkina 외 4명)
  - 다 열어 두어도 답에 오르거나 페이지를 가져가는 것은 아니었다(James Cummings 외 2명)
  - ChatGPT가 저장해 둔 것으로 답한다면 OAI-SearchBot이 올 때 페이지가 읽히니 그 봇은 들어오게 둔다(Ali Khallad 외 1명)
  - 이름이 비슷한 학습용·검색용 봇을 뭉뚱그려 막으면 인용까지 끊긴다(퍼널해커_장원근)
  - 코드의 app/robots.ts가 public/robots.txt를 조용히 가려, 막았다고 여긴 것이 하나도 막히지 않았다(longsizhuo)
  - robots.txt로 막은 경로를 무시한 크롤러가 있었다(蜘蛛da侠)
  - 학습용 crawler에 열어 두면 학습 자료에 들 기회가 생긴다(Katelyn Urich)
  - 네이버 블로그에 쓴 글은 ChatGPT나 Claude가 인용할 수 없다(황영아_벨라)
  - AI 크롤러까지 더해 하루 요청이 1,000~1,500번에서 75,000번 넘게로 늘었다(Derek Haines)
  - 접근 규칙은 내용으로 무엇을 해도 되는지 말하지 않아 Content-Signal 한 줄을 더했다(Joost de Valk)
- **그대로 믿기 전에** — 갈라서 봐야 했다는 쪽의 蜘蛛da侠는 블로그가 아니라 IP 조회 도구 사이트의 로그다. Flavio Copes는 양쪽에 다 있다. 줄을 짧게 쓰자는 것과 봇마다 따로 움직인다는 것을 함께 말했다. David Konitzny는 GEO 측정 SaaS(Peec AI)를, Flavio Copes와 hirajo는 자기 제품을 판다. Cloudflare가 끼는 조건은 블로그를 Cloudflare Pages 같은 곳에 올리면 그대로 걸린다.

### 흔한 믿음: AI는 큰 매체·Reddit·위키피디아를 주로 인용해 개인 블로그는 거의 인용되지 않는다

- **겪은 사람들은** 갈린다. 작은 사이트·개인 블로그도 인용되거나 사람을 데려왔다는 사람이 12명, Reddit·커뮤니티나 큰 곳이 답을 차지했다는 사람이 10명이다. Suganthan Mohanadasan은 양쪽에 다 있다. 해 본 사람들은 질문의 종류를 나눴다. 정확성이 중요한 질문은 공식·관공서가, 후기·비교·경험을 묻는 질문은 블로그·커뮤니티가 받는다고 보고 그쪽 질문을 노렸다(체크, 리스트AI, 이리_E_LEE).
- **작은 곳도 인용됐다는 쪽의 말** — 블로그 글: 189명(74%) — 새 사이트 9개에서 ChatGPT로 온 257명이 처음 연 페이지 — hirajo [출처](https://qiita.com/hirajo/items/83cc8fbf8c5c6c22a0d2)
- **커뮤니티·큰 곳이 차지했다는 쪽의 말** — 그 답의 인용 8개 가운데 6개가 r/whatnotapp 스레드로 갔다. — Suganthan Mohanadasan [출처](https://suganthan.com/blog/chatgpt-searches-subreddits/)
- **작은 곳도 인용됐다는 12명** — 자기 블로그·사이트를 꾸리는 사람 7명(BuzzRiding 운영자 · yomitoka · Ishant Sharma · Tw93 · Shinobis_ia · A_D_E_P_T · CharlieDigital), 여러 사이트의 AI 인용을 잰 SEO·GEO 실무자 4명(hirajo · 오픈타임GEO · Glenn Gabe · Suganthan Mohanadasan), 사이트를 막 연 사람 1명(Pat @ AIToolsRecap)
- **커뮤니티·큰 곳이 차지했다는 10명** — 자기 사이트를 꾸리거나 고객 사이트를 맡은 사람 6명(Gregory Scott Henson · Mike Viewfy · zisen · Ann Smarty · yaojingang · 정복희), AI 가시성 도구를 만든 사람 2명(Suganthan Mohanadasan · shadow88sky532), 사이트를 막 연 사람 1명(이리_E_LEE), AI 검색을 써 본 사람 1명(自留格式)
- **이런 조건을 단 사람도 있다**
  - 정확성이 중요한 질문은 공식·관공서·대형 포털이 차지하고, 후기·비교·경험을 묻는 질문에서 블로그·커뮤니티가 쓰인다(체크 외 4명)
  - 엔진·모델 판마다 인용하는 곳이 다르다 — 같은 note 글이 ChatGPT에서는 0건, Perplexity에서는 28건 인용됐다(上村菜穂 외 3명)
  - Reddit에 직접 써서 인용을 노리면 꾸준히 맞는 비율이 낮고, 링크를 남기면 쫓겨난다(Code Pocket 외 1명)
  - 글을 올릴 곳은 로그인 없이 열리는지, AI 크롤러에 열려 있는지에 따라 값이 갈린다(用户6170966)
  - 자기 도메인 블로그는 플랫폼 안의 추천·검색 유입이 없어 스스로 알려야 한다(naokirin)
  - 사용자 글·forum 글은 1차 증거가 아니라 배경 맥락으로 다뤄진다(David Konitzny)
  - 큰 매체는 페이지 요약이 미리 만들어져 맥락에 들어간다(David McSweeney)
  - 글 114편 가운데 AI에서 방문이 온 것은 9편이었다(Suraj Vishwakarma)
  - 글만 있는 사이트는 영상이 인용되는 주제에서 자리가 없다(BuzzRiding 운영자)
  - 밖의 비교 사이트 정보를 고치자 AI 답이 바뀌었다(정복희)
- **그대로 믿기 전에** — 작은 곳도 인용됐다는 쪽의 hirajo는 자사 SaaS 사이트 9개의 숫자이고 자기 제품을 판다. Glenn Gabe의 사례는 AI 생성 글로 가득한 YMYL 사이트였다. 오픈타임GEO와 Suganthan Mohanadasan은 GEO 대행·도구를 판다. 큰 곳이 차지했다는 쪽의 상당수는 구매·브랜드 추천 질문으로 쟀고, 개발 블로그가 받을 기술 질문으로 잰 사람은 A_D_E_P_T·CharlieDigital·Tw93처럼 자기 기술 블로그·문서를 말한 사람에 그친다.

### 흔한 믿음: AI 답에 인용돼도 클릭이 거의 없어 블로그 방문은 늘지 않는다

- **겪은 사람들은** 갈린다. AI에서 사람이 왔다는 사람이 11명, 긁어 가는 것에 비해 오는 사람은 아주 적다는 사람이 15명이다. Pat @ AIToolsRecap은 양쪽에 다 있다. 사람이 왔다는 쪽은 대부분 ChatGPT에서 왔고, 방문 수보다 가입률·전환을 쟀다(임주일, hirajo).
- **사람이 왔다는 쪽의 말** — AI 가운데 정말 사람을 데려온 것은 ChatGPT뿐이다. OpenAI 검색 크롤러가 3.8만 페이지를 긁고 3,234번의 클릭을 돌려줬고, 아직 늘고 있다: 요 며칠은 하루 100~200명에서 500명 넘게. — 蜘蛛da侠 [출처](https://damodev.csdn.net/6ad4c19d49ed150a32d877a1.html)
- **오는 사람이 적다는 쪽의 말** — 인용 하나를 보낼 때마다 그들의 크롤러는 1,241 페이지를 긁어 갔다. 돌려받는 방문에 비해 아주 많이 읽은 셈이다. — Dries Buytaert [출처](https://dri.es/markdown-llms-txt-and-ai-crawlers)
- **사람이 왔다는 11명** — 자기 블로그·서비스 사이트를 꾸리는 사람 8명(蜘蛛da侠 · Hricha Shandily · 정복희 · Jay Dhobi · clintmcmahon · Shinobis IA · 임주일 · Flavio Copes), 자사 사이트 여럿을 잰 운영자 1명(hirajo), 사이트를 막 연 사람 1명(Pat @ AIToolsRecap), AI가 틀린 설명을 들려 보낸 사람을 받은 서비스 주인 1명(Adrian Holovaty)
- **오는 사람이 적다는 15명** — 자기 블로그·사이트를 꾸리는 사람 8명(Dries Buytaert · BrainCommunity · timebank.space 운영자 · 张文保 · 上村菜穂 · Derek Haines · Olga Braginskaya · Tw93), 여러 사이트의 AI 인용을 잰 SEO 실무자 3명(Glenn Gabe · Suganthan Mohanadasan · Wil Reynolds), 블로그·사이트를 막 연 사람 4명(Pat @ AIToolsRecap · michan74 · New Way Capital Advisory · alw)
- **이런 조건을 단 사람도 있다**
  - 방문보다 사이트 이름 검색·전환이 늘었다(Matt Henderson 외 2명)
  - AI마다 돌려주는 방문이 다르다 — ClaudeBot은 6.1만 페이지를 긁고 Claude에서 온 사람은 0이었다(蜘蛛da侠 외 1명)
  - 사람 대신 움직인 에이전트의 요청이 사람 pageview의 넷에 셋이었다(Rita Klubochkina 외 1명)
  - 중국어권에서는 豆包에서 온 방문자도 있다(祈雪于凛冬 외 1명)
  - 수로는 Google 검색에서 오는 사람이 아직 AI의 4~8배다(hirajo)
  - 인기 글의 유입 80~86%가 Direct로 잡혀 어디서 왔는지 구분하기 어렵다(zatoima)
  - 인용되면 사람들이 실제로 보는 서너 개 링크 가운데 하나가 된다(Olga Braginskaya)
  - 2년쯤 안에 블로그 독자 대부분이 LLM을 거쳐 올 것이라 본다(A_D_E_P_T)
- **그대로 믿기 전에** — 사람이 왔다는 쪽은 IP 조회 도구, Plausible 자사 사이트, SK브로드밴드, 리틀리, hirajo의 자사 SaaS, Pat의 도구 모음처럼 서비스·도구 사이트가 많고, 개인 기술 블로그 글로 잰 사람은 Flavio Copes·Jay Dhobi·clintmcmahon 정도다. Shinobis IA의 "4.6배"는 본인이 인용한 남의 연구 수치다. 오는 사람이 적다는 쪽의 Glenn Gabe·Suganthan Mohanadasan·Wil Reynolds는 SEO 대행·자문을 판다.

### 흔한 믿음: AI가 어떻게 검색하는지에 맞춰 키워드·질문 문장을 골라 쓰면 AI 답에 뽑힐 수 있다

- **겪은 사람들은** 갈린다. 키워드·질문 문장을 맞춰도 답에 나오지 않았다는 사람이 9명, 페이지에 그 낱말이 없으면 AI가 페이지를 버린다는 사람이 9명이다. Suganthan Mohanadasan은 양쪽에 다 있다. 해 본 사람들은 검색량처럼 질문을 세려다 그만두고, 독자의 상황에서 나올 구체적인 질문 하나에 글 하나를 썼다(Code Pocket, 정복희, New Way Capital Advisory). 쓰기 전에 그 질문을 AI에 넣어 지금 누가 인용되는지부터 봤다(리스트AI, BuzzRiding 운영자).
- **맞춰도 안 나왔다는 쪽의 말** — 구매 의도가 있는 질문 20개를 네 assistant에 돌렸다. 내 브랜드는 한 번도 나오지 않았고, 말을 어떻게 바꾸든 같은 큰 이름 셋이 나왔다. — AtlasForgeX [출처](https://www.indiehackers.com/post/everyones-adding-llms-txt-almost-nothing-is-reading-it-0af4304280)
- **낱말이 있어야 한다는 쪽의 말** — find가 빗나가면(낱말이 페이지에 없으면) agent는 대개(약 60%) 다른 키워드를 시도하지만, 넷에 하나쯤은 페이지를 버리고 새 Bing 검색을 한다. 기대한 키워드가 없는 페이지는 빨리 버려진다. — David Konitzny [출처](https://peec.ai/blog/how-chatgpt-deep-research-reads-your-site-what-the-logs-reveal)
- **맞춰도 안 나왔다는 9명** — 자기 사이트를 꾸리거나 고객 사이트를 맡은 사람 4명(Code Pocket · AtlasForgeX · yomitoka · Ishant Sharma), 여러 사이트의 AI 인용을 잰 SEO·GEO 실무자 4명(Suganthan Mohanadasan · Wil Reynolds · Katelyn Urich · David McSweeney), 블로그를 막 연 사람 1명(Tawan Shamsanor)
- **낱말이 있어야 한다는 9명** — 여러 사이트의 AI 인용을 잰 SEO·GEO 실무자 5명(David Konitzny · hirajo · Suganthan Mohanadasan · Kevin Indig · Chris Long), 자기 블로그·회사 사이트를 꾸리는 사람 3명(윤원 · 임주일 · Olga Braginskaya), 사이트를 막 연 사람 1명(Pat @ AIToolsRecap)
- **이런 조건을 단 사람도 있다**
  - 사람들이 AI에 넣는 질문은 제각각이고 결과는 물을 때마다 바뀐다(Rand Fishkin 외 2명)
  - 질문은 도구의 숫자가 아니라 독자의 상황·대화에서, 아직 글을 모르는 사람의 입장에서 찾는다(Code Pocket 외 2명)
  - 그 질문을 넣어 보고 지금 출처가 공식·대형 포털뿐이면 피하고, 작은 사이트 몇 개거나 비어 있으면 노린다(리스트AI 외 2명)
  - 구체적인 질문 하나에 글 하나, 직접 해 본 실패담·실측처럼 좁은 검색어를 노린다(New Way Capital Advisory 외 1명)
  - 글은 자기가 비교인지 설명인지 어떤 종류의 정보인지 드러내야 한다(Metehan Yesilyurt)
  - 어떤 질문을 노리고 어떻게 잴지 방법을 아직 찾지 못했다(박상형)
- **그대로 믿기 전에** — 맞춰도 안 나왔다는 쪽의 상당수는 구매·브랜드 추천 질문으로 쟀고, 개발 블로그가 받을 기술 질문과 다르다. 낱말이 있어야 한다는 쪽의 말은 키워드를 고른 효과가 아니라, 이미 찾아온 AI가 페이지 안에서 낱말을 찾지 못하면 떠난다는 말이다. David Konitzny는 Peec AI, Suganthan Mohanadasan은 Keyword Insights를 판다. Code Pocket의 글은 GEO 배포 도구로 올린 것일 수 있다.

### 흔한 믿음: 질문-답 형식, 앞에 결론(answer-first), 통계·인용을 넣으면 AI 인용이 크게(최대 40%) 늘어난다

- **겪은 사람들은** 갈린다. 질문-답 형식·짧은 구조 서식은 효과가 없었다는 사람이 8명, 숫자·통계·출처를 넣은 글이 더 인용됐다는 사람이 8명이다. yaojingang·Code Pocket·Shinobis IA는 양쪽에 다 있다. 형식은 통하지 않았고 숫자는 통했다고 말한다. 해 본 사람들은 소제목을 질문 대신 그대로 인용될 단정문으로 바꾸고(Shinobis IA), AI가 뽑아 갈 한 문장 주장을 글 첫머리에 먼저 썼다(Code Pocket, 정복희).
- **형식은 안 통했다는 쪽의 말** — 짧고 구조화되고 글머리 목록에 고유명사를 앞에 둔 "Perplexity 친화적" 댓글을 일부러 8개 써 봤다. 여덟 개 중 하나도 인용되지 않았다. — Code Pocket [출처](https://dev.to/code_pocket_99fdbc771/tracking-47-reddit-comments-through-perplexity-citation-rails-2lm8)
- **숫자가 통했다는 쪽의 말** — 숫자·통계가 있는 페이지의 평균 영향력 0.1171, 없는 페이지 0.0725, +61.55% — yaojingang [출처](https://github.com/yaojingang/geo-citation-lab/blob/main/01-experiments/04-repet/final_report.md)
- **형식은 안 통했다는 8명** — 자기 블로그·사이트를 꾸리며 실험한 사람 4명(Code Pocket · yaojingang · Shinobis IA · Olga Braginskaya), 여러 사이트의 AI 인용을 잰 연구·실무자 4명(Rahul Vishwakarma 외 2명 · Katelyn Urich)
- **숫자가 통했다는 8명** — 자기 블로그·사이트를 꾸리는 사람 6명(yaojingang · Code Pocket · Shinobis IA · 윤원 · Viva Aura Studio · Ishant Sharma), 여러 사이트의 AI 인용을 잰 실무자 1명(Suganthan Mohanadasan), 블로그를 막 연 사람 1명(Tawan Shamsanor)
- **이런 조건을 단 사람도 있다**
  - 숫자·주장에는 물으면 내놓을 근거가 있어야 하고, 되풀이된 말이 아닌 구체적이고 뻔하지 않은 출처여야 한다(Robby Stein 외 5명)
  - 답이 되는 한 문장을 글 첫머리·HTML 첫 화면에 일반 텍스트로 두고 머리 부분은 가볍게 한다(Code Pocket 외 3명)
  - 여러 선택지를 비교한 비교·모음 글, 여러 제목으로 나눈 실습 튜토리얼이 인용됐다(Pat @ AIToolsRecap 외 2명)
  - 점수를 올리려고 채워 넣은 FAQ나 AI 생성 글은 품질 문제가 되어 나중에 Google core update에 맞기 쉽다(Glenn Gabe 외 1명)
  - meta description을 40시간 다듬었지만 인용은 움직이지 않았다(Code Pocket)
  - 20~39자 소제목이 가장 많이 인용되고 60자를 넘으면 떨어진다(Kevin Indig)
  - 짧은 문단과 다양한 어휘가 눈에 띄었다(u/AI_Andyyy)
  - 인용된 페이지는 후보 상위 5% 안이었지만 가장 잘 맞는 페이지였던 것은 20%뿐이다(Suganthan Mohanadasan)
- **그대로 믿기 전에** — 형식은 안 통했다는 쪽의 Code Pocket 여덟 개는 블로그 글이 아니라 Reddit 댓글이다. Olga Braginskaya는 측정 도구 Indexably의 연구를 옮긴 것이다. 숫자가 통했다는 쪽의 yaojingang은 중국어로 공개한 실험 저장소이고 "영향력"은 그 실험이 정한 점수다. Code Pocket(GEO 대행)과 Suganthan Mohanadasan(AI SEO 대행·도구)은 자기 서비스를 판다. 믿음에 적힌 "최대 40%"를 자기 블로그에서 다시 냈다는 사람은 이 말들 가운데 없다.

### 흔한 믿음: schema.org 구조화 데이터(JSON-LD: Article·FAQ)를 넣으면 AI 인용이 는다

- **겪은 사람들은** 갈린다. LLM에게 JSON-LD는 페이지 위 글일 뿐이라 인용을 늘리지 않았다는 사람이 6명, schema가 인용을 늘린다는 사람이 4명이다. 해 본 사람들은 이미 있는 JSON-LD는 Bing·Google rich result용으로 두되 ChatGPT·Claude 인용을 기대하고 더하지는 않았고(Tw93), 화면에 실제로 있는 것만 schema로 적었다(황영아_벨라).
- **글일 뿐이라는 쪽의 말** — schema는 일부러 깨 두었다. 그래도 LLM은 데이터를 돌려줬다. LLM에게 JSON-LD는 중괄호를 살짝 곁들인 페이지 위 글일 뿐이었기 때문이다 — Mark Williams-Cook [출처](https://markwilliamscook.substack.com/p/schema-llms-and-the-low-bar-for-evidence)
- **schema가 늘린다는 쪽의 말** — Schema 마크업이 있는 브랜드는 AI에 언급될 확률이 없는 쪽의 3배다 — shadow88sky532 [출처](https://www.v2ex.com/t/1199387)
- **글일 뿐이라는 6명** — 여러 사이트의 AI 인용을 잰 SEO·GEO 실무자 4명(Mark Williams-Cook · Suganthan Mohanadasan · Katelyn Urich · u/AI_Andyyy), 자기 사이트를 꾸리는 사람 2명(用户6170966 · Tw93)
- **schema가 늘린다는 4명** — 자기 사이트를 꾸리는 사람 2명(Viva Aura Studio · Ishant Sharma), AI 가시성 도구를 만든 사람 1명(shadow88sky532), 블로그를 막 연 사람 1명(Tawan Shamsanor)
- **이런 조건을 단 사람도 있다**
  - schema가 있어도 찾아지지 않으면 인용은 0이었고, 더 큰 효과는 글 쓰는 방식에서 왔다(Lucas 외 4명)
  - JavaScript로 끼워 넣거나 <head>에만 두면 대부분의 AI는 보지 못한다(Olga Braginskaya 외 1명)
  - 효과가 있어도 주로 Google AI Overviews 쪽에서 몇 %이고, Gemini에서는 사실상 0이다(Code Pocket)
  - 이름이 겹치는 개인·새 브랜드처럼 누구인지 구분하는 일이 중요한 곳에만 들인다(Mark Williams-Cook)
  - 넣을 schema를 하나씩 "우리 화면에 이게 실제로 있나?"로 골랐다(황영아_벨라)
  - 구조화 데이터는 검색 결과의 별점·가격 같은 표시 요소에 쓰일 수 있다(David McSweeney)
- **그대로 믿기 전에** — schema가 늘린다는 쪽의 "3배"는 자기 AI 가시성 도구(RankWeave)를 홍보하는 글에 출처 없이 나온다. 같은 쪽의 Ishant Sharma는 이름이 겹친 경우라 Mark Williams-Cook이 들인다는 자리와 맞물린다. Code Pocket의 6~10%는 GEO 대행이 고객 내부 자료로 잰 값이다. u/AI_Andyyy는 측정 도구 Indexably를 만든 쪽이다.

### 새로 나온 말: 작은 사이트가 AI 답에 인용되는 데 가장 큰 막힘은 글·마크업이 아니라 밖의 믿을 만한 곳에서 언급·링크되는 것이다

- **겪은 사람들은** 갈린다. 마크업은 쉬운 몫이고 밖의 믿을 만한 곳이 언급해 주는 일이 막혔다는 사람이 5명, backlink 없이도 인용됐다는 사람이 2명이다. 해 본 사람들은 링크 개수보다 서로 다른 곳에서 온 링크를 셌고(Olga Braginskaya), 프로필이나 글을 올릴 수 있는 믿을 만한 도메인을 짚어 첫 문단을 다시 썼다(Ishant Sharma).
- **밖의 언급이 막는다는 쪽의 말** — 마크업은 쉬운 20%였다. 어려운 80%, 곧 믿을 만한 진짜 출처가 프로젝트를 언급하게 하는 일은 JSON-LD 블록에 들어가지 않는 일이다. — Lucas [출처](https://dev.to/_9848c5582063b42abecb7/i-tried-geo-on-my-indie-tool-it-was-just-seo-heres-the-gsc-data-59gn)
- **링크 없이도 인용됐다는 쪽의 말** — 내 domain rating은 3.2다. ... backlink 캠페인 없이 ChatGPT 첫 인용이 나왔다. — Shinobis_ia [출처](https://coderlegion.com/18044/im-a-designer-not-a-developer-heres-how-i-got-ai-models-to-cite-my-blog)
- **밖의 언급이 막는다는 5명** — 자기 블로그를 꾸리거나 고객 사이트를 맡은 사람 2명(Code Pocket · Olga Braginskaya), 여러 사이트의 AI 인용을 잰 실무자 2명(Bryan Gunawan · u/AI_Andyyy), GEO를 해 보다 그만둔 사람 1명(Lucas)
- **링크 없이도 인용됐다는 2명** — 자기 블로그를 꾸리는 사람 1명(Shinobis_ia), 사이트를 막 연 사람 1명(New Way Capital Advisory)
- **이런 조건을 단 사람도 있다**
  - backlink 개수가 아니라 서로 다른 곳에서 온 링크가 쳐진다(u/AI_Andyyy 외 1명)
  - ChatGPT는 도메인이 목록에 있는지만 보고, 같은 도메인의 좋은 기사와 돈 낸 보도자료를 구분하지 않는다(David McSweeney)
  - 프로필이 있거나 글을 올릴 수 있는 믿을 만한 도메인을 모두 짚어 첫 문단에 같은 이름들을 넣었다(Ishant Sharma)
  - 한 페이지의 순위보다 그 도메인이 한 주제에 걸쳐 넓게 있는지가 더 중요할 수 있다(Katelyn Urich)
- **그대로 믿기 전에** — "도메인 신호 77%"는 측정 도구 Indexably의 연구이고 Olga Braginskaya와 Bryan Gunawan이 같은 연구를 옮겼다. 링크 없이도 인용됐다는 쪽의 New Way Capital Advisory는 블로그가 아니라 9,200쪽짜리 부동산 데이터 사이트다. Code Pocket은 GEO 대행이다.

### 새로 나온 말: 글 목록 깊이 묻힌 글은 sitemap만으로 읽히지 않고, 설명하는 이름의 내부 링크로 글끼리 이어야 크롤러·에이전트가 깊은 글까지 닿는다

- **겪은 사람들은** 갈린다. 깊은 글이 읽히지 않아 글끼리 링크를 이었다는 사람이 3명, 크롤러가 쪽 넘김·분류 페이지까지 다 훑어 갔다는 사람이 2명이다. 해 본 사람인 hirajo는 페이지 넘김 목록 뒤에 묻힌 글 520편의 등록률이 2.5%인 것을 보고 글로 가는 링크를 새로 깔았다.
- **링크로 이어야 한다는 쪽의 말** — 글이 520편 있는데 Google에 등록된 것은 2.5%였습니다. 원인은 글 목록이 페이지 넘김이라 2쪽 이후가 읽히지 않고, 소개 페이지 632개가 서로 37개씩 링크하는 반면 글로 가는 링크는 0개였던 것입니다. — hirajo [출처](https://qiita.com/hirajo/items/46973d8b6e2c31d18607)
- **다 훑어 갔다는 쪽의 말** — ClaudeBot이 278번 긁어 URL 167개에 닿았다 — 글 약 90편 사이트의 글과 분류 페이지를 거의 다 훑은 셈이다. — timebank.space 운영자 [출처](https://timebank.space/archives/crawler-log-seo-geo-2026)
- **링크로 이어야 한다는 3명** — 여러 사이트를 재거나 GEO 측정을 하는 사람 2명(hirajo · David Konitzny), 자기 사이트 로그를 본 사람 1명(sip)
- **다 훑어 갔다는 2명** — 자기 사이트 로그를 본 사람 2명(Cihangir Bozdogan · timebank.space 운영자)
- **이런 조건을 단 사람도 있다**
  - 학습용 크롤러는 다 훑지만, 검색 색인용·사용자 요청 봇은 홈·가격 페이지·상위 글 한두 편에 몰린다(Cihangir Bozdogan)
  - AI 크롤러가 가장 많이 가져간 경로는 글이 아니라 robots.txt와 sitemap.xml이었다(timebank.space 운영자)
  - llms.txt를 둔 뒤 수집되는 페이지 분포가 넓어졌다(张文保)
- **그대로 믿기 전에** — 링크로 이어야 한다는 쪽의 hirajo 숫자는 AI가 아니라 Google 등록률이고, 글 520편짜리 사이트다. David Konitzny는 GEO 측정 SaaS를 판다. 다 훑어 갔다는 쪽은 글 90편 남짓의 작은 블로그와 학습용 크롤러의 경우다.

### 새로 나온 말: AI 답이 인용하는 글은 대부분 영어라 한국어로만 쓴 블로그는 인용될 자리가 좁다(반대: AI는 묻는 언어와 다른 언어의 글도 인용한다)

- **겪은 사람들은** 갈린다. 인용 출처의 대부분이 영어이고 영어 글이 다른 나라 사람에게도 닿는다는 사람이 2명, 묻는 언어의 글이 인용되거나 읽혔다는 사람이 2명이다. 한국어 블로그로 직접 잰 사람은 없다.
- **영어가 차지한다는 쪽의 말** — 가려낼 수 있는 표본에서 미국 출처가 82.70~86.76%, 영어 출처가 82.90~95.07%를 차지한다 — yaojingang [출처](https://github.com/yaojingang/geo-citation-lab/blob/main/01-experiments/04-repet/final_report.md)
- **묻는 언어의 글이 인용됐다는 쪽의 말** — 영어 답에서 레바논 출처는 분류한 인용의 31.6%, 아랍어 답에서는 56.7%로 늘었다 — 40개 질문 × 2언어 × 4개 AI 검색, 320개 답. — Mohamed Soufan [출처](https://hackernoon.com/your-language-changes-who-ai-search-cites)
- **영어가 차지한다는 2명** — 자기 사이트로 실험한 사람 1명(yaojingang), 사이트를 막 연 사람 1명(Pat @ AIToolsRecap)
- **묻는 언어의 글이 인용됐다는 2명** — 직접 실험하거나 자기 블로그 로그를 본 사람 2명(Mohamed Soufan · timebank.space 운영자)
- **이런 조건을 단 사람도 있다**
  - 학습용 크롤러는 Accept-Language를 보내지 않아, 기본 언어로 떨어지는 판만 본다(Cihangir Bozdogan)
  - 중국어 글에는 豆包·Bytespider처럼 영어권과 다른 AI·크롤러가 따로 있다(timebank.space 운영자)
- **그대로 믿기 전에** — 양쪽 모두 한국어가 아니다 — 레바논·아랍어, 중국어 블로그, 영어 사이트의 중국 사용자다. Pat @ AIToolsRecap이 말한 것은 사용자의 위치이지 질문의 언어가 아니다. 한국어 질문에서 한국어 블로그가 얼마나 인용되는지는 이 말들로 정해지지 않는다.

### 새로 나온 말: AI에게 읽히려면 llms.txt보다 사이트가 여는 MCP 서버·에이전트용 검색 endpoint가 낫다

- **겪은 사람들은** 갈린다. 에이전트용 문(MCP·검색 endpoint)을 따로 여는 쪽을 말한 사람이 2명, 그것은 llms.txt 위에 얹는 층이라는 사람이 2명이다. 해 본 사람인 zatoima는 Hugo 블로그의 llms-full.txt를 받아 쓰는 MCP 서버를 만들었고, Flavio Copes는 실제 에이전트가 얼마나 부르는지 보기 전에는 유료 검색 endpoint를 열지 않았다.
- **에이전트용 문을 여는 쪽의 말** — 에이전트는 llms.txt보다 MCP로 몇 배 더 자주 우리에게 온다. — Adam Altman [출처](https://redocly.com/blog/llms-txt-still-overhyped)
- **llms.txt 위의 층이라는 쪽의 말** — 처음엔 저장소를 clone해 로컬 md를 바로 읽었지만, 쓰는 사람에게 clone을 강요하는 게 불편해 사이트가 내는 llms-full.txt를 HTTP로 받는 방식으로 바꿨다 — MCP 서버가 llms.txt 위에 선다. — zatoima [출처](https://zatoima.github.io/hugo-blog-mcp-server-llms-txt/)
- **에이전트용 문을 여는 2명** — 개발 문서 도구 회사를 이끄는 사람 1명(Adam Altman), 자기 블로그를 꾸리는 사람 1명(Flavio Copes)
- **llms.txt 위의 층이라는 2명** — 자기 블로그를 꾸리는 사람 2명(zatoima · Joost de Valk)
- **이런 조건을 단 사람도 있다**
  - 점검 도구 점수는 25에서 83으로 올랐지만, 에이전트가 MCP를 실제로 불렀다는 로그는 없다(Joost de Valk)
  - 전체 글 데이터는 MCP 서버 메모리에 두고, 검색 도구는 제목 목록만 돌려준다(zatoima)
- **그대로 믿기 전에** — 에이전트용 문을 여는 쪽의 Adam Altman은 API 문서 도구 Redocly의 CEO라 개발자가 에이전트로 찾는 문서 사이트의 숫자다. Flavio Copes는 Cloudflare 검색 endpoint가 1,000번에 0.75달러라 서두르지 않는다고 했다. 개인 블로그에서 MCP 호출을 센 사람은 이 말들 가운데 없다.

### 새로 나온 말: AI에 인용되려면 짧은 글보다 1,000~3,000 단어의 긴 글이 낫다(반대: 글 길이는 거의 상관없다)

- **겪은 사람들은** 갈린다. 긴 글이 통했다는 사람이 2명, 인용된 글이 더 길지 않았다는 사람이 3명이다. 자기 블로그 글 114편을 잰 Suraj Vishwakarma는 AI에서 방문을 받은 글이 오히려 조금 짧았다.
- **긴 글이 통했다는 쪽의 말** — AI에 정말 통하는 것은 '짧고 날카로운 의견 글'이 아니라 '길고, 구조화되고, 뽑아 쓸 수 있고, 질문에 딱 맞는' 증거 페이지다. 영향력 높은 페이지는 평균 1,943 단어, 낮은 페이지는 170 단어뿐이다 — yaojingang [출처](https://github.com/yaojingang/geo-citation-lab/blob/main/01-experiments/04-repet/final_report.md)
- **길이는 상관없다는 쪽의 말** — 보다시피 AI에서 방문을 받은 글이 오히려 더 짧다[평균 911단어 대 988단어]. 긴 글이 더 인용된다는 통념과 어긋난다. — Suraj Vishwakarma [출처](https://surajondev.hashnode.dev/how-i-got-article-views-from-chatgpt-gemini-and-perplexity)
- **긴 글이 통했다는 2명** — 자기 사이트를 꾸리는 사람 2명(yaojingang · Ishant Sharma)
- **길이는 상관없다는 3명** — 자기 블로그를 꾸리는 사람 2명(Suraj Vishwakarma · Olga Braginskaya), 측정 도구를 만든 사람 1명(u/AI_Andyyy)
- **이런 조건을 단 사람도 있다**
  - ChatGPT는 페이지마다 300 단어쯤의 구간만 맥락으로 쓰는 것으로 보인다(David McSweeney)
- **그대로 믿기 전에** — 긴 글이 통했다는 쪽의 1,943 대 170은 의견 글과 증거 페이지를 비교한 실험이고, Ishant Sharma의 12,000 단어 문서는 이름 겹침을 풀려고 쓴 기준 문서다. 길이는 상관없다는 쪽의 u/AI_Andyyy와 Olga Braginskaya는 Indexably의 같은 연구를 말한다. Suraj Vishwakarma의 차이는 77 단어다.

### 흔한 믿음: 날짜를 밝히고 자주 고친 최신 글이 AI 인용에 유리하다

- **겪은 사람들은** 갈린다. 새 글이 오히려 검색 결과에 나오지 않았다는 사람이 1명, 날짜만 바꿔도 순위가 최신 쪽으로 옮겨 갔다는 사람이 10명이다. 해 본 사람들은 빌드할 때마다 lastmod에 오늘 날짜를 찍지 않았고(퍼널해커_장원근, 황영아_벨라), 고친 뒤에는 크롤러가 다시 올 때까지 옛 판이 인용된다고 보고 기다렸다(Ali Khallad).
- **새 글이 안 나왔다는 쪽의 말** — 2026년 10월 이후 공개된 인기 글 25편은 두 회사 모두 검색 결과에 한 번도 나오지 않았다. Claude 쪽 검색에 나온 note 글 가운데 가장 새것은 10월 11일 공개, 인용된 글 가운데 가장 새것은 8월 공개다. — yomitoka [출처](https://note.com/yomitoka/n/nb804061cef40)
- **날짜가 순위를 옮겼다는 쪽의 말** — 연구진은 같은 글·같은 품질에 가짜 발행일만 붙여 AI 모델이 다시 순위를 매기게 했고, 날짜만으로 상위 10개가 거의 5년 더 최신 쪽으로 옮겨 갔다. — Metehan Yesilyurt [출처](https://metehan.ai/blog/i-found-it-in-the-code-science-proved-it-in-the-lab-the-recency-bias-thats-reshaping-ai-search/)
- **새 글이 안 나왔다는 1명** — 자기 블로그 플랫폼 글을 잰 사람 1명(yomitoka)
- **날짜가 순위를 옮겼다는 10명** — 여러 사이트의 AI 인용을 잰 연구·실무자 7명(Metehan Yesilyurt · Rahul Vishwakarma 외 2명 · Seer Interactive · Samanyou Garg · Chris Long), 자기 블로그 로그를 본 사람 2명(timebank.space 운영자 · 张文保), 블로그를 막 연 사람 1명(Tawan Shamsanor)
- **이런 조건을 단 사람도 있다**
  - 잘 만든 설명형·참고 글은 오래된 것도 인용되고, 뉴스 정리 글은 반짝 뒤 죽는다(Seer Interactive 외 3명)
  - lastmod를 빌드마다 오늘 날짜로 찍으면 믿지 않게 되고, sitemap을 읽지 않는 봇에게는 lastmod가 닿지 않는다(퍼널해커_장원근 외 2명)
  - 엔진마다 최신 쪽으로 기우는 정도가 다르다 — ChatGPT·Perplexity는 최신 쪽, Claude는 고르게, Google AIO는 오래된 자기 색인(Code Pocket 외 2명)
  - 날짜 유무의 효과는 여섯 모델 가운데 둘·셋에서만 뚜렷했다(Rahul Vishwakarma 외 2명)
  - 질문 종류마다 얼마나 새것을 찾는지가 다르고, 역사 질문도 뉴스처럼 최신 쪽으로 기운다(Suganthan Mohanadasan 외 1명)
  - 페이지를 고쳐도 다시 크롤될 때까지 옛 판·옛 제목이 인용된다(Ali Khallad 외 1명)
  - 새 글이 인용에 반영되기까지 가장 빨라도 2주, 네 엔진에 다 인용된 글은 넉 달 전에 나온 글이었다(Cihangir Bozdogan 외 1명)
- **그대로 믿기 전에** — 날짜가 순위를 옮겼다는 쪽의 Metehan Yesilyurt는 Waseda 대학의 재순위 실험을 전한 것이라 실제 AI 검색에서 잰 것이 아니다. Seer Interactive·Samanyou Garg(Writesonic)·Chris Long(Nectiv)은 SEO 대행·도구 회사다. 새 글이 안 나왔다는 yomitoka의 결과는 새 글이 아직 색인되지 않은 탓일 수 있고, 반영까지 몇 주가 걸린다는 조건과 맞물린다.

### 새로 나온 말: 사람·제품 이름을 모든 글에서 한결같이 쓰는 편집이 구조화 데이터보다 AI 인용을 더 움직인다

- **겪은 사람들은** 갈린다. 이름을 글마다 하나로 맞춘 편집이 인용을 움직였다는 사람이 4명이고, 구조화 데이터의 구분 문장이 바로 그 장치를 겨냥한다는 사람이 1명이다. Ishant Sharma는 양쪽에 다 있다. 본문의 네 낱말(이름·회사·일·도시)을 늘 함께 쓰고, JSON-LD에도 구분 문장을 넣었다.
- **이름을 맞추라는 쪽의 말** — [8개 고객, 질의 160개에서 entity 정리 뒤] A+B 등급 비율이 21%에서 29%로, 상대로 약 38% 올랐다. — Code Pocket [출처](https://dev.to/code_pocket_99fdbc771/entity-disambiguation-versus-schema-which-moved-citations-more-1h3i)
- **구조화 데이터도 겨냥한다는 쪽의 말** — [JSON-LD의 disambiguatingDescription] 거기에 구분 문장을 넣는 것이 이름을 잘못 가리는 바로 그 장치를 겨냥한다. — Ishant Sharma [출처](https://dev.to/digitalishant/how-i-fixed-an-ai-name-collision-that-was-killing-my-agency-leads-full-technical-stack-3nff)
- **이름을 맞추라는 4명** — 자기 사이트를 꾸리거나 고객 사이트를 맡은 사람 2명(Code Pocket · Ishant Sharma), 여러 사이트의 AI 인용을 잰 실무자 1명(David McSweeney), 블로그를 막 연 사람 1명(Tawan Shamsanor)
- **구조화 데이터도 겨냥한다는 1명** — 마케팅 에이전시를 꾸리는 사람 1명(Ishant Sharma)
- **그대로 믿기 전에** — Code Pocket의 고객은 제품 이름이 문서마다 달랐던 B2B 회사이고, 숫자는 밖에서 다시 볼 수 없는 내부 자료다. Ishant Sharma는 유명인과 이름이 겹친 경우다. 개인 블로그에 바로 해당하는 것은 Tawan Shamsanor의 말이다. 글마다 자신을 "글쓴이", "우리 팀", 이름, "나"로 다르게 부르면 AI가 한 사람으로 묶지 못한다는 것이다.

### 새로 나온 말: AI는 근거 페이지가 없으면 사이트 이름만 보고 지어내 설명하므로, 사이트가 스스로를 설명하는 소개 문장이 인용의 바탕이 된다

- **겪은 사람들은** 다르게 말한 사람이 없다. 사이트 공개 첫날 AI 질문 25개를 넣어 본 이리_E_LEE가 이 말을 했고, 해 본 사람들은 글 첫머리에 자기가 누구인지 한 줄로 밝혔다(Olga Braginskaya).
- **이름으로 지어낸다는 쪽의 말** — AI는 근거가 없으면 이름으로 추측한다. 그래서 사이트가 스스로를 정확히 설명하는 문장(소개, llms.txt, 구조화 데이터)이 중요합니다. — 이리_E_LEE [출처](https://www.gpters.org/marketing/post/first-day-release-five)
- **이름으로 지어낸다는 1명** — 사이트를 막 연 사람 1명(이리_E_LEE)
- **이런 조건을 단 사람도 있다**
  - AI는 더 한결같고 서로 참조된 학습 자료를 가진 쪽으로 기운다(Ishant Sharma)
  - 이력서처럼 만들지 않고 글 첫머리 한 줄로 누군지 밝히면 충분하다(Olga Braginskaya)
  - ChatGPT는 공식 사이트에 가서 자기 기준에 맞는지 보고, 정보가 없거나 찾기 어려우면 넘어간다(Nick Haigler)
  - 스스로를 설명하는 사이트가 있어도 AI는 없는 기능을 지어냈다(Adrian Holovaty)
- **그대로 믿기 전에** — 이리_E_LEE는 비개발자가 만든 여행 정보 사이트의 공개 첫날 결과라 시간이 지난 뒤의 모습은 모른다. Adrian Holovaty의 일은 소개 문장이 있어도 지어냄을 막지 못한 경우다.

### 새로 나온 말: AI 인용을 가르는 페이지 쪽 신호는 글 짜임이나 schema보다 canonical·lang·meta description 같은 기본 HTML 머리말이다

- **겪은 사람들은** 다르게 말한 사람이 없다. AI에 인용된 페이지 18,000여 개를 분석한 측정 도구 쪽의 말이고, Olga Braginskaya가 그 결과를 자기 블로그에 옮겨 적용했다.
- **머리말이 가른다는 쪽의 말** — 페이지 단위에서 가장 큰 차이를 낸 것은 doctype, lang 속성, canonical 태그, meta description 같은 것이었고, schema·FAQ 블록·단어 수가 아니었다. — u/AI_Andyyy [출처](https://www.reddit.com/r/AI_SearchOptimization/comments/1s3tkrq/we_analyzed_18000_aicited_pages_heres_what_stood/)
- **머리말이 가른다는 2명** — 측정 도구를 만든 사람 1명(u/AI_Andyyy), 자기 블로그를 꾸리는 사람 1명(Olga Braginskaya)
- **그대로 믿기 전에** — 두 사람 모두 Indexably의 같은 분석을 말하고, 그 분석은 페이지 쪽 신호 전체가 인용의 23%만 설명한다고도 적는다. meta description을 40시간 다듬어도 인용이 움직이지 않았다는 Code Pocket의 말과 맞서고, 상관을 본 분석이라 머리말을 고쳐서 인용이 늘었다는 기록은 아니다.

### 새로 나온 말: ChatGPT는 페이지를 몇 초 안에 가져오고 끊으므로 응답이 느린 서버의 글은 잘리거나 후보에서 빠진다

- **겪은 사람들은** 다르게 말한 사람이 없다. ChatGPT의 검색 동작을 뜯어본 David McSweeney 한 사람의 짐작이다.
- **느리면 잘린다는 쪽의 말** — 이 timeout은 2초 언저리라고 짐작한다. 서버가 빨리 응답하면 페이지를 받을 시간이 많고, 느리면(TTFB 1초 넘음) 시간이 적어 글이 잘리기 쉽다. — David McSweeney [출처](https://queryburst.com/blog/how-chatgpt-works/)
- **느리면 잘린다는 1명** — AI 검색 동작을 분석하는 도구를 만든 사람 1명(David McSweeney)
- **그대로 믿기 전에** — 본인이 "짐작한다"고 적었고 잰 숫자는 없다. QueryBurst라는 자기 도구의 블로그다.

### 새로 나온 말: 새 블로그는 AI 크롤러가 글 대부분을 수집하기까지 1~2년이 걸린다

- **겪은 사람들은** 다르게 말한 사람이 없다. 자기 사이트와 고객 사이트 하나의 22주 크롤러 로그를 본 张文保 한 사람의 말이다.
- **오래 걸린다는 쪽의 말** — 새 사이트가 75% 넘는 (AI 수집) 범위에 이르려면 보통 18~24개월 꾸준히 운영해야 한다. — 张文保 [출처](https://zhangwenbao.com/ai-agent-crawler-log-decoding-8-ua-traffic-attribution.html)
- **오래 걸린다는 1명** — 자기 사이트 로그를 본 사람 1명(张文保)
- **그대로 믿기 전에** — 22주 로그에서 18~24개월을 말한 것이라 직접 잰 기간보다 길다. 중국어 사이트이고, 글 90편 남짓의 블로그를 ClaudeBot이 몇 주 만에 거의 다 훑었다는 timebank.space 운영자의 말과 맞서지 않는지 따져 봐야 한다.

### 새로 나온 말: 새 글을 IndexNow로 Bing에 알리면 AI 쪽 크롤러의 발견이 두세 달에서 몇 주로 앞당겨진다

- **겪은 사람들은** 다르게 말한 사람이 없다. 张文保 한 사람이 시의성 있는 새 글은 IndexNow로 Bing에 알렸다고 말한다.
- **알리면 빨라진다는 쪽의 말** — 새 글이 올라가 Common Crawl에 나타나기까지 보통 8~12주다. 시의성 높은 글이면 IndexNow로 Bing과 CCBot에 알려(CCBot은 Bing의 발견 경로에서 새 URL 일부를 가져간다) 발견을 약 2~4주로 줄일 수 있다. — 张文保 [출처](https://zhangwenbao.com/ai-agent-crawler-log-decoding-8-ua-traffic-attribution.html)
- **알리면 빨라진다는 1명** — 자기 사이트 로그를 본 사람 1명(张文保)
- **그대로 믿기 전에** — 대상은 학습 자료가 되는 Common Crawl이고, ChatGPT 같은 AI가 답할 때 쓰는 검색 봇이 빨리 오는지는 말하지 않는다. 앞당겨진 기간을 잰 로그는 글에 없다.

## 물음 밖에서 나온 것
- 흔한 믿음: AI에게 인용되는지는 ChatGPT 등에 직접 물어보거나 referrer(chatgpt.com 등)로 잴 수 있다 — 다르게 말한 사람: ChatGPT나 구글 AI에 100번 물으면 두 응답이 같은 브랜드 목록을 줄 확률은 100분의 1이 안 된다. — Rand Fishkin (SparkToro) [출처](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/)
- 흔한 믿음: 개인 블로그 글이 AI에 인용되게 하는 일(GEO)은 구글 검색 방문이 AI 답으로 줄어서 생겼고 앞으로 더 커진다 — 다르게 말한 사람: AI 검색 방문은 계속 늘겠지만, 실제 데이터를 보면 대부분의 사이트에서 방문의 다수는 여전히 organic search, 특히 Google 검색이 데려온다. — Glenn Gabe [출처](https://www.gsqi.com/marketing-blog/ai-search-traffic-compared-to-google/)
- 새로 나온 말: 조회수·좋아요가 많은 인기 글일수록 AI에 더 인용되지는 않는다 — 두 배 이상 읽힌 글보다 조회수가 적은 글 쪽이 AI에 인용돼 있었던 것이다. — 上村菜穂 [출처](https://note.com/nahouemura/n/n8991613afaff)
- 새로 나온 말: AI 에이전트는 사이트에 없는 URL을 짐작해 요청하므로 404 로그가 새로 쓸 글과 잡아 둘 주소의 목록이 된다 — 에이전트들은 favicon 안내 글의 URL을 how-to-favicon-in-2024, -2025, -2026으로, "six files"와 "three files" 두 판으로 짐작해 약 65번 요청했다. 우리가 그 글을 해마다 고친다고 여긴다. — Rita Klubochkina, Travis Turner (Evil Martians) [출처](https://evilmartians.com/chronicles/which-ai-actually-reads-your-site-two-months-of-llm-traffic-measured)
- 새로 나온 말: AI가 만든 글이 공개 플랫폼에 쌓이면서 AI 검색 답의 질이 떨어진다 — 중국어 인터넷도 지금은 AI가 만든 slop으로 가득해서 AI 검색 엔진의 효과가 점점 나빠진다. — 自留格式 [출처](https://sspai.com/post/96413)
- 새로 나온 말: 같은 ChatGPT라도 무료 기본 모델과 유료 Thinking 모델은 인용하는 출처가 거의 겹치지 않는다 — 무료 등급 ChatGPT는 이제 Thinking 등급과 근본부터 다른 화면이다. 같은 세대 모델인데 인용 출처가 거의 다 다르다. — Samanyou Garg (Writesonic) [출처](https://writesonic.com/blog/gpt-5-5-citation-study-vs-gpt-5-4) — 그대로 믿기 전에: Writesonic은 AI 노출을 재는 GEO 도구를 파는 회사이고, 이 말을 한 사람은 이 사람 하나다.

## 찾지 못한 것
- 게시글 형식(Q1): AI가 만든 HTML 글을 블로그에 그대로 올려 본 한국어 1인칭 후기, 통째 HTML 글을 올렸다가 되돌린 사람, HTML·인터랙티브 글을 읽은 독자의 말 — 한국어·영어·일본어·중국어로 찾았지만 쓴 사람의 기록과 도구 문서만 나왔다
- 그림(Q2): draw.io 그림을 개인 블로그에 넣어 본 한국어 후기, viewer embed(viewer.diagrams.net·mkdocs-drawio)를 블로그에 써 본 1인칭, 그림 속 SVG 글자를 AI 에이전트가 읽는지 직접 시험한 사람 — 못 찾았다. 일본어 글은 모두 .drawio.svg·.drawio.png를 쓰고 .drawio 하나만 원본으로 두는 글은 없었다
- AI의 검색 방식(Q3): Google AI Mode의 fan-out을 만든 엔지니어 본인의 글(Lenny's Podcast 대본은 유료 벽), Reddit r/SEO·r/bigseo 댓글(403), 키워드를 바꾼 뒤 인용이 바뀌었다는 한국어 1인칭 실험(0건)
- 인용 받는 블로그(Q4): 한국어 개인 블로그(티스토리·velog·브런치)의 AI 유입 숫자, 날짜만 바꾼 전후를 잰 개인, GEO 논문 저자·재현자의 말, 글 길이를 바꿔 잰 개인, 개인 사이트 MCP 서버를 외부 에이전트가 실제로 부른 로그 — 못 찾았다. 새 줄 판의 일부 검색은 검색 한도가 다 돼 돌지 못했다
- 열지 못한 글: Growth Memo "Shorter, Focused Content Wins in ChatGPT"(유료 벽), Lenny's Newsletter의 Google AI Mode 대본(유료 벽), Shinobis "602 prompts, 21,000 citations" 원글(404), searchviu JSON-LD 실험(404), developer.aliyun.com AI 크롤러 로그 글(슬라이더 인증), x.com iPullRank 글(로그인 만료), Reddit r/AI_SearchOptimization "18,000 AI-cited pages"의 .json(403)
- 겪은 사람의 말만으로 정해지지 않는 것: 한국어로만 쓸지 영어판을 같이 낼지는 이 블로그의 독자를 누구로 볼지에 달렸다. 인용의 결과로 무엇을 바랄지(방문·이름 알리기·일 제안)도 사용자가 정할 일이다
