# blog

내가 한 일을 모아 보이고, 나중에 만들 제품을 알리는 한국어 개인 블로그다. 사람이 직접 찾아오는 것보다, AI 가 글을 읽고 답에 내 이름을 올리는 것을 노린다. 이름은 블로그 주인의 실명 유원우와 아이디 uwonu606 이다. 문서에서 owner 와 사용자는 이 블로그 주인을 가리키고, agent 는 주인의 요청으로 조사하고 설계를 쓴 코딩 AI 를 가리킨다.

## 전체 그림

글 하나가 쓰여서 AI 답에 오르기까지 이렇게 간다.

| 단계 | 일어나는 일 |
|---|---|
| 쓴다 | 글 하나는 저장소의 md 파일 하나이고, 에이전트가 쓰고 고친다. HTML 이 필요한 자리에만 AI 가 만든 JS 없는 HTML 을 끼우고, 그림은 `.drawio.svg` 로 넣는다 |
| 굽는다 | Astro 가 build 때 페이지를 JS 없는 HTML 로 다 굽는다. 글마다 같은 주소의 `.md` 판을 같이 내고, 그림 속 글자를 뽑아 그림 아래 접힌 글로 붙인다 |
| 올린다 | 구운 페이지를 Cloudflare Pages 에 올린다 |
| 알린다 | Bing Webmaster Tools 와 Google Search Console 에 등록하고, 새 글은 IndexNow 로 알린다. robots.txt 는 AI 봇을 모두 연다 |
| 인용된다 | AI 가 검색 색인에서 글을 찾아 읽고 답에 인용하기를 노린다. 글 하나가 독자의 질문 하나에 답하게 써서, 그 질문을 받은 AI 의 답에 글과 내 이름이 오르게 한다. notes 글은 인용을 기대하지 않는다 |
| 잰다 | 정해 둔 질문을 AI 에 여러 번 묻고, 내 이름이 몇 번 나오는지 센다. Cloudflare 의 요청 기록에서 AI 봇이 다녀간 수도 센다 |

글은 네 종류로 나눈다.

| 종류 | 주소 | 담는 것 |
|---|---|---|
| notes | `/notes/<slug>/` | learn 노트(배우며 막힌 것과 해 본 것) |
| work | `/work/<slug>/` | 만든 것과 해 본 것의 기록 |
| products | `/products/<name>/` | 제품마다 한 쪽 |
| about | `/about/` | 이름과, 나는 누구이고 무엇을 만드는지 한 문장 |

## 문서

| 문서 | 담은 것 |
|---|---|
| [DESIGN.md](DESIGN.md) | 무엇을 왜 이렇게 정했는지. 사이트 구조, 글의 틀, AI 에 찾히는 법, 재는 법 |
| [GLOSSARY.md](GLOSSARY.md) | 이 저장소에서 쓰는 낱말의 뜻(글, 한 일, learn 노트, 이름, 에이전트 같은 것) |
| [CHART.md](CHART.md) | 이 일의 지도. 지금 어디까지 됐는지, 정할 것, 누가 무엇을 정했는지 |
| [CHART-LOG.md](CHART-LOG.md) | 이 일에서 한 것을 차례로 적은 기록 |
| [.claude/rules/writing.md](.claude/rules/writing.md) | 글을 쓰는 에이전트가 읽는 글쓰기 지침 |
| [docs/research.md](docs/research.md) | 설계의 근거가 된 조사 정리. AI 답에 인용된 일을 겪은 사람의 글 131편에서 나온 말과 출처 링크 |
| `CLAUDE.md`, `docs/agents/` | 이 저장소에서 일하는 agent 가 읽는 설정(issue tracker, triage label, 도메인 문서) |

## 로컬에서 보기

도메인을 사기 전에는 배포하지 않고 로컬에서만 본다.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 굽는다
```
