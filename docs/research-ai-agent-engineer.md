# 조사 정리: AI agent engineer 라는 직무

about 페이지에 "AI agent engineer(AI 에이전트 엔지니어)가 되려 한다"는 한 문장을 쓰기 전에, 이 이름을 회사와 실무자가 실제로 어떤 뜻으로 쓰는지 2026-11-30 에 조사했다. 읽은 것은 회사의 채용 공고 원문 15건(영어 8, 한국어 7), 채용 board 12곳의 공개 API 로 받은 공고 3,742건의 제목, 회사 engineering blog 와 실무자의 글 10편이다. 괄호 속 숫자는 그쪽에 선 출처 수이고, 출처 링크는 해당 절에 있다.

공고 원문은 Ashby·Greenhouse 의 공개 API, 회사 채용 페이지, 원티드·사람인·잡코리아·캐치·인크루트에서 읽었다. Google(Staff Applied AI Agent Engineer)은 페이지 본문이 읽히지 않았고, GE Vernova·Zoom 의 AI Agent Engineer 공고는 404 라 셈에서 뺐다.

| 물음 | 출처들의 말 |
|---|---|
| 1. "AI Agent Engineer" 류 공고는 무엇을 맡기고 무엇을 요구하나 | 담당 업무를 읽을 수 있었던 공고 13건 모두가 LLM 위에 agent 를 설계·구현·배포·운영하는 일을 맡긴다. 자주 나온 것은 tool calling·orchestration·RAG(11건), 평가(evals)·검증(11건), 고객사·현업과 요구사항을 맞추는 일(8건)이다. 영어 공고 7건 가운데 6건이 고객이나 사내 현업을 직접 상대하는 자리다. |
| 2. 이 이름은 agent 를 만드는 사람인가, agent 로 engineering 하는 사람인가 | 명사 "agent engineer"·"agent engineering"은 만드는 쪽이다(공고 13건, 실무자 글 5편). 형용사 "agentic engineer"·"agentic engineering"은 coding agent 로 소프트웨어를 만드는 쪽이다(공고 1건, 실무자 2명). 두 뜻을 한 이름 아래 둔 출처는 swyx 의 2023년 분류 하나이고, 그것도 갈래마다 이름을 따로 붙였다. "AI agent engineer" 제목으로 coding agent 를 쓰는 일을 맡긴 공고는 찾지 못했다. |
| 3. AI engineer, applied AI engineer, ML engineer, prompt engineer, forward deployed engineer 와 무엇이 다른가 | agent engineer 는 AI engineer 의 하위 갈래로 놓인다(3곳). 일의 모양은 forward deployed engineer(FDE)와 거의 같다는 말이 있다(1곳). 실제로 같은 Scale AI 가 한 제목 안에 "Applied AI"판과 "Forward Deployed Engineering"판을 나눠 뽑는다. ML engineer 는 모델을 만들고, AI engineer 는 남이 만든 모델을 붙여 쓴다(2곳). prompt engineer 라는 제목은 12개 board 에서 0건이었다. |

## 1. 공고가 맡기는 일과 요구하는 것

### 주장: AI agent engineer 공고는 LLM agent 를 만들어 production 에 올리고 운영하는 일을 맡긴다

- **공고들은** 한쪽으로 모인다. 담당 업무를 읽을 수 있었던 13건이 모두 agent 를 설계·구현·배포·운영하는 일을 적었고, 다른 일을 맡긴 공고는 없었다. 자주 나온 요소는 tool calling·orchestration·RAG(11건), evals·검증(11건), 고객사·현업과 요구사항을 맞추는 일(8건), production 신뢰성·관측(observability)(7건)이다. agent 프레임워크 이름(LangChain·LangGraph·Google ADK·OpenAI Agent SDK)을 자격 요건에 적은 공고는 한국어 2건(현대캐피탈·딥오토)이다. MCP 도 2건(현대오토에버·딥오토)에 나왔다.
- **영어 공고의 말**
  - "Engineer and implement AI agents and workflows that automate and augment knowledge work." / "Establish and maintain evaluation frameworks, metrics, and test harnesses for AI agent behavior and output quality." — GM, AI Agent Engineer, 2026-07-24 [출처](https://search-careers.gm.com/en/jobs/jr-202606937/ai-agent-engineer)
  - "Design and deliver production-grade AI agents … These aren't prototypes" / "Drive the Agent Development Life Cycle (ADLC)" — Sierra, Software Engineer, Agent (South Korea), 2026-08-25. 이 공고의 첫 항목이 Sierra 의 글 "Meet the AI agent engineer"로 링크된다. [출처](https://jobs.ashbyhq.com/Sierra/3cdeb98c-a25c-4f3b-a704-1418556454bc)
  - "Design and deploy production AI agents that leverage the latest advances in large language models, reasoning, retrieval, memory, and tool use." / "Design rigorous evaluation frameworks using offline benchmarks, online A/B experiments, golden datasets, regression suites, LLM-as-a-Judge, and human evaluation." — Scale AI, Frontier Agents Engineer (Applied AI), 2026-07-31 [출처](https://job-boards.greenhouse.io/scaleai/jobs/4720573005)
  - "Develop agent runtimes, orchestration frameworks, context pipelines, execution services, and tool integrations" — Scale AI, Frontier Agents Engineer (Forward Deployed Engineering), 2026-05-15 [출처](https://job-boards.greenhouse.io/scaleai/jobs/4694861005)
  - "Design and engineer the core agentic logic governing agent behavior, applying engineering principles to optimize quality, reliability, and correctness across non-deterministic model outputs." — Decagon, Agent Deployment Engineer, 2026-11-16 [출처](https://jobs.ashbyhq.com/decagon/30b94a32-66bb-49cb-8879-03c9d00240f0)
  - "Designs, builds and improves what the GTM Agent does to create pipeline" / "Writes evals for every feature shipped, and ships each feature with its scorecard row." — LangChain, Agent Engineer, Pre-sales, 2026-11-20 [출처](https://jobs.ashbyhq.com/langchain/32c6fe13-76e0-49a2-849d-991014416987)
  - "Collaborate with the sales team to understand customer requirements and design tailored AI-driven solutions" / "3+ years of experience in a solutions engineering or technical consulting role" — Liberate, AI Agent Engineer, 날짜는 "Posted 6+ months ago"로만 보인다 [출처](https://careers.redpoint.com/companies/liberate-2/jobs/58865221-ai-agent-engineer)
- **한국어 공고의 말**
  - "AI Agent 및 Agentic AI 아키텍처 설계 및 Orchestration 구현", "MCP 기반 채널 연동 아키텍처 설계 및 구현", 우대 "A2A·MCP 등 에이전트 프로토콜을 활용한 개발 경험" — 현대오토에버, [Tech] AI Engineer - AI Agent 엔지니어, 경력 5년 이상, 접수 시작 2026-06-15, 상시채용 [출처](https://lab.incruit.com/jobs/2606150001000)
  - "AI Agent 설계 및 개발", "RAG Framework 구현 및 최적화", "Prompt/Context Engineering 및 최적화", "AI Agent 평가 및 검증", 자격 "Python 및 관련 라이브러리(Langchain, Langgraph, Google ADK 등) 활용 능력" — 현대캐피탈, AI Agent Engineer, 경력 4~12년, 상시채용(조회 때 마감 표시) [출처](https://www.wanted.co.kr/wd/298403)
  - "코드 분석, 테스트, 배포, 장애 대응 등 DevOps workflow 자동화 Agent 개발", "LLM 기반 멀티 에이전트 협업 구조 설계 (planning / execution / feedback loop)", "프롬프트 엔지니어링 및 Tool-Calling 구조 설계" — 에이티씨아이, Software Engineer (AI Agent Engineer), 경력 1~5년, 상시채용 [출처](https://www.wanted.co.kr/wd/349626)
  - "LLM·VLM 기반 AI 에이전트 설계 및 구현", 우대 "RAG, Tool-using Agent, 멀티스텝 Reasoning 등 최신 에이전트 아키텍처 구현 경험" — 로민, AI 에이전트 엔지니어, 경력 1년 이상, 날짜는 보이지 않음 [출처](https://senior.saramin.co.kr/recruitment/view/51566600)
  - "AI 에이전트가 고객사에서 실제로 일을 해내게 만드는 사람입니다." / "고객사의 CS 업무를 파악하고 사람과 AI가 나눠 맡을 기준 설계", "오픈 전 에이전트 품질 검증, 운영 중 문제 원인 분석과 개선" — 제너러티브랩, 에이전트 엔지니어, 학교 게시판 2026-11-17 게시 [출처](https://econ.uos.ac.kr/job-info/20310)
  - "프롬프트 최적화", 에이전트 간 연결과 행동 계획 개선, 워크플로우 성능 평가, "다양한 MCP Tool 통합 및 검증", 자격 "LangGraph, OpenAI Agent SDK, A2A 등 Agent SDK 사용 경험" — 딥오토, [인턴] Agentic AI Engineer, 2025-07-04 게시 [출처](https://zighang.com/recruitment/29aa748f-c3ad-423a-8ab3-96051fb09fa6)
- **담당 업무를 읽을 수 있었던 13건** — 영어 7건(GM · Sierra · Scale AI 2건 · Decagon · LangChain · Liberate), 한국어 6건(현대오토에버 · 현대캐피탈 · 에이티씨아이 · 로민 · 제너러티브랩 · 딥오토)
- **제목만 확인한 2건** — NAVER, AI 에이전트 엔지니어(경력), 2026-07-30~08-11 접수, 담당 업무가 페이지에 없다 [출처](https://www.jobkorea.co.kr/Recruit/GI_Read/49693418). 캐치에는 같은 제목이 "(~10/12)"로 한 번 더 올라 있다 [출처](https://m.catch.co.kr/NCS/RecruitInfoDetails/574671). Google, Staff Applied AI Agent Engineer 는 페이지 본문이 읽히지 않았다 [출처](https://www.google.com/about/careers/applications/jobs/results/123603248421446342-staff-applied-ai-agent-engineer/).
- **이런 조건을 단 공고도 있다**
  - 영어 공고 7건 가운데 6건이 고객이나 사내 현업을 직접 상대한다. GM 공고만 읽은 부분에서 고객 대면을 적지 않았다. Sierra 는 "Comfort working directly with customers", Decagon 은 "technical and customer-facing", Liberate 는 sales 와 post-sales 지원을 적었다. LangChain 은 사내 영업팀(SDR·AE)을 고객으로 둔다.
  - 경력 문턱이 넓다. 인턴(딥오토)부터 경력 1년(로민), 3~7년(GM), 5년 이상(현대오토에버)까지 있고, 제너러티브랩은 전공·스펙을 묻지 않고 "고객의 말에서 진짜 문제를 찾아내는 분"을 찾는다.
  - 에이티씨아이는 코드 분석·테스트·배포를 대신하는 agent 를 만들게 한다. engineering 일을 하는 agent 를 만드는 자리다. 이 사람이 coding agent 로 일하라는 요구는 아니다.
  - 생성형 AI 도구를 자기 일에 써 본 경험을 적은 공고는 한국어 2건이다. 제너러티브랩은 우대 사항에 "AI 도구를 업무에 깊이 활용해 본 경험"을 적었다. 인핸스는 "생성형 AI 도구를 개인과 팀의 개발 생산성 향상에 적극적으로 활용해본 경험"을 적었는데, 제목이 AgentOS Engineering Lead 라 13건 셈에는 넣지 않았다 [출처](https://www.wanted.co.kr/wd/399272).
- **그대로 믿기 전에** — 13건은 검색에 걸린 것과 공개 API 가 있는 회사에 기운 표본이다. 영어 쪽은 Sierra·Decagon·Scale·LangChain 처럼 agent 를 파는 회사가 대부분이라, 고객 대면 비중이 크게 나온다. 한국어 공고 가운데 현대캐피탈·딥오토는 조회 때 마감이었고, 로민은 날짜가 보이지 않는다. Liberate 공고는 VC(Redpoint)의 portfolio 채용 board 에서 읽었다. 공고 13건을 사람이 직접 읽고 분류했고, 요소별 숫자도 손으로 셌다.

### 주장: 큰 AI 회사들은 "Agent Engineer"라는 제목을 거의 쓰지 않는다

- **board 의 제목들은** 한쪽으로 모인다. 12개 회사(OpenAI · Anthropic · Sierra · Decagon · Scale AI · LangChain · Databricks · Harvey · Perplexity · Cognition · Cursor · Replit)의 공개 채용 API 로 2026-11-30 에 공고 3,742건의 제목을 받았다. 제목에 "Agent Engineer"·"Agents Engineer"가 그대로 든 공고는 11건이고, 두 회사(Scale AI 10 · LangChain 1)뿐이었다. 같은 날 "Forward Deployed"는 8개 회사의 204건, "Applied AI Engineer"는 6개 회사의 72건이었다.
- **회사마다 고른 이름** — Sierra 는 "Software Engineer, Agent"(제목에 agent 와 engineer 가 함께 든 공고 37건), Decagon 은 "Agent Deployment Engineer", Scale AI 는 "Frontier Agents Engineer", OpenAI·Anthropic 은 "Applied AI Engineer"와 "Forward Deployed Engineer"를 쓴다. Sierra 공고는 직무 소개를 "Meet the AI agent engineer"글로 잇는다. 제목은 바뀌었어도 회사 안에서 부르는 이름은 그대로 남았다고 볼 수 있다.
- **제목에 agent 와 engineer 가 함께 든 96건** — Sierra 37 · Scale AI 12 · OpenAI 11 · Databricks 11 · Decagon 9 · Perplexity 7 · Anthropic 4 · Harvey 3 · LangChain 1 · Replit 1 (Cognition·Cursor 0)
- **그대로 믿기 전에** — 12개 회사는 Ashby·Greenhouse 에 공개 board 가 있는 미국 AI 회사로 골랐다. 일반 기업(GM 처럼 "AI Agent Engineer"를 그대로 쓰는 곳)과 한국 회사는 이 셈 밖이다. 셈은 그날 열려 있던 공고만 센다. 제목 셈은 정규식으로 했다.

## 2. 만드는 사람인가, agent 로 engineering 하는 사람인가

### 주장: "agent engineer"는 agent 를 만드는 사람이고, "agentic engineering"은 coding agent 로 소프트웨어를 만드는 일이다

- **출처들은** 낱말에 따라 갈린다. 명사 agent 를 앞에 둔 "agent engineer"·"agent engineering"은 agent 를 만드는 일을 가리킨다(공고 13건, 실무자 글 5편: Sierra · LangChain · Latent Space · The Pragmatic Engineer · 라이너). 형용사 agentic 을 붙인 "agentic engineer"·"agentic engineering"은 coding agent 로 소프트웨어를 만드는 일을 가리킨다(공고 1건, 실무자 2명: Simon Willison · Andrej Karpathy). 두 뜻을 한 분류에 함께 놓은 출처는 swyx 의 2023년 발표 하나다. 거기서도 갈래마다 이름이 다르다. "AI agent engineer" 제목으로 coding agent 를 쓰는 일을 맡긴 공고는 찾지 못했다.
- **만드는 쪽의 말**
  - individuals who work with our customers to design, build, and ship agents using Sierra's platform: Agent OS. / We see our agent engineers as a part of the broader AI Engineering sub-discipline. — Natalie Meurer(Sierra), 2024-07-11 [출처](https://sierra.ai/blog/meet-the-ai-agent-engineer)
  - Agent engineering is the iterative process of refining non-deterministic LLM systems into reliable production experiences. / Agent engineering isn't a new job title. — The LangChain Team, 2025-12-09 [출처](https://www.langchain.com/blog/agent-engineering-a-new-discipline)
  - the field of Agent Engineering is just now becoming the hottest thing in AI Engineering — Latent Space(swyx 의 2025 AI Engineer Summit keynote 를 글로 푼 것), 2025-03-24. agent engineering 의 요소를 IMPACT(Intent · Memory · Planning · Authority · Control flow · Tools)로 적었다. [출처](https://latent.space/p/agent)
- **coding agent 로 만드는 쪽의 말**
  - I use the term agentic engineering to describe the practice of developing software with the assistance of coding agents. — Simon Willison, Agentic Engineering Patterns 가이드(2026-02 부터 연재) [출처](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/)
  - "Decompose features and tasks into well-scoped pieces that coding agents can execute against" / "Hands-on production experience with Claude Code or an equivalent AI coding agent" — Cult of Coders, Agentic Engineer, 2026-09-21 수집 [출처](https://hiddenjobs.dev/company/cult-of-coders/jobs/agentic-engineer-3cceff4d/)
  - Karpathy 는 2026년 2월 X 글에서 vibe coding 다음 이름으로 "agentic engineering"을 골랐다. 보도에 따르면 사람이 코드를 직접 치지 않고 agent 를 지휘하며 감독한다는 뜻이다. 원래 X 글은 읽지 못했고, 날짜도 보도마다 2월 4·8·10일로 갈린다. [보도](https://thenewstack.io/vibe-coding-is-passe/)
- **둘을 한 분류에 놓은 말** — swyx 는 AI engineer 를 셋으로 나눴다. "AI-enhanced engineer"(AI 가 "Assists the engineer"), "AI product engineer"(AI 가 "Supplies product capabilities"), "AI engineer agent"(사람이 아닌 agent 가 "Potentially performs engineering work"). — swyx, AI Engineer Summit 2023 발표 "The 1000x AI Engineer" [출처](https://www.ai.engineer/talks/qaJXBMwUkoE-1-000x-ai-engineer)
- **만드는 쪽 18곳** — 공고 13건(1절 목록), 회사 blog 2편(Sierra · LangChain), 실무자 매체 2편(Latent Space · The Pragmatic Engineer), 한국 회사 blog 1편(라이너, "AX Engineer"라는 다른 제목)
- **coding agent 로 만드는 쪽 3곳** — 실무자 2명(Simon Willison · Andrej Karpathy[보도로만 확인]), 공고 1건(Cult of Coders)
- **이런 조건을 단 출처도 있다**
  - 두 뜻이 만나는 자리가 있다. OpenAI 의 Applied AI Engineer, Codex 는 고객사 engineering 조직에 coding agent(Codex) 흐름을 짜 넣는 자리다. 공고에는 "build advanced AI coding workflows, integrations, automations, and evaluation systems—often using Codex itself as part of your development process"라고 적혀 있다(2026-09-23) [출처](https://jobs.ashbyhq.com/openai/566a5565-925c-4367-9912-6b64841beba2). 제목은 agent engineer 가 아니다.
  - Anthropic 의 Applied AI Engineer, Commercial 은 고객이 만들 reference 구현의 예로 "Claude Code running across the software development lifecycle"를 들었다(2026-11-18) [출처](https://job-boards.greenhouse.io/anthropic/jobs/5483945008). Anthropic FDE 공고는 고객에게 줄 산출물로 "MCP servers, sub-agents, and agent skills"를 적었다(2026-08-17) [출처](https://job-boards.greenhouse.io/anthropic/jobs/5391016008).
  - 12개 board 의 96건 가운데 공고 본문에 coding agent 도구(Claude Code · Cursor · Codex · Copilot)가 나온 것은 19건이다. 그 가운데 대부분은 Codex·Replit Agent 처럼 coding agent 제품 자체를 만드는 자리이거나, 고객용 "copilot"을 가리킨 말이었다. 그 사람이 coding agent 로 일하는 것을 업무로 적은 공고는 1건이다(Harvey, Engineering Manager, Agents: "Shape how the team builds with AI coding agents"). Sierra 의 Software Engineer, Agent Builder 는 Cursor·Claude Code 로 agent 만들기를 빠르게 하는 일을 연구 과제로 적었다.
- **그대로 믿기 전에** — "agentic engineer" 공고는 1건만 원문으로 읽었다. dev.to 의 공고 모음 글이 InCommon(Frontend Agentic Engineer)과 Netomi(SDE II, Agentic Engineer)도 Cursor·Claude Code 경험을 요구한다고 적었으나 원문은 확인하지 않았고, 다른 1건(Rodeo)은 서비스가 닫혀 읽지 못했다. Cult of Coders 공고는 회사 페이지가 아니라 공고 수집 사이트에서 읽었다. Karpathy 의 말은 보도로만 봤다. 낱말로 가르는 것도 깔끔하지 않다. "Agentic AI Engineer"(딥오토)처럼 agentic 이 engineer 가 아니라 AI 에 붙으면 다시 만드는 쪽이고, 현대오토에버도 "Agentic AI 아키텍처"를 만드는 일로 썼다. 그래서 coding agent 쪽 숫자 3은 만드는 쪽 18과 같은 무게로 셀 수 없다. 대신 한국어 공고 6건과 12개 board 에서도 "agent engineer" 제목이 coding agent 를 쓰는 일을 뜻한 예가 나오지 않았다. 그러니 "AI 에이전트 엔지니어"라고만 쓰면 읽는 사람은 agent 를 만드는 사람으로 읽는다고 보는 편이 안전하다.

## 3. 이웃한 직무와의 차이

### 주장: agent engineer 는 AI engineer 의 하위 갈래이고, 일의 모양은 forward deployed engineer 와 거의 같다

- **출처들은** 한쪽으로 모인다. agent engineer 를 AI engineer 안의 갈래로 놓은 출처가 3곳(Sierra · Latent Space · The Pragmatic Engineer)이고, 다르게 놓은 출처는 찾지 못했다. FDE 와 거의 같다고 한 출처는 1곳(The Pragmatic Engineer)이다. 공고에서도 Scale AI 가 Frontier Agents Engineer 를 "(Applied AI)"판과 "(Forward Deployed Engineering)"판으로 나눠 뽑는다. Sierra 공고 9건 이상은 지역 언어(한국어·스페인어·독일어 등)를 요구했다. 고객사와 그 나라 말로 일하는 자리라는 뜻이다.
- **FDE 와 같다는 말** — "Agent engineer" is a brand new role that looks very similar to an FDE. … This Agent Engineer role actually feels almost identical to the FDE role — Gergely Orosz, The Pragmatic Engineer, 2025-08-12. 같은 글은 이 role 을 2024년 무렵 AI startup 몇 곳이 들여왔다고 적고 Sierra 를 예로 든다. [출처](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers)
- **FDE 가 무엇인지** — "A software engineer who alternates between being embedded with customer teams and core product engineering teams." Palantir 가 2010년대 초에 "Delta"라는 이름으로 만들었고, 제품 engineer(Dev)는 "one capability, many customers", Delta 는 "one customer, many capabilities"라고 갈랐다. — 같은 글 [출처](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers)
- **직무별 차이** — 출처에서 끌어낸 표다. 한 칸에 출처 하나 이상을 댔다.

| 직무 | 출처가 말하는 일의 중심 | 출처 |
|---|---|---|
| ML engineer | 모델을 학습시키고 다듬는다. AI engineer 는 여기서 갈라져 나왔다. | Chip Huyen [출처](https://newsletter.pragmaticengineer.com/p/the-ai-engineering-stack) |
| AI engineer | 남이 학습시킨 foundation model 을 API 로 받아 제품을 만든다. "less about model development, and more about adapting and evaluating models" | Chip Huyen(2025-05-20) [출처](https://newsletter.pragmaticengineer.com/p/the-ai-engineering-stack), swyx(2023-06-30) [출처](https://latent.space/p/ai-engineer) |
| Applied AI engineer | AI 회사(OpenAI · Anthropic)가 고객사를 붙어 돕는 기술 자문 겸 구현 자리. Anthropic 공고는 "as they go from using Claude to building on it"이라고 적었다. | Anthropic [출처](https://job-boards.greenhouse.io/anthropic/jobs/5483945008), OpenAI [출처](https://jobs.ashbyhq.com/openai/566a5565-925c-4367-9912-6b64841beba2) |
| Forward deployed engineer | 고객사에 들어가 그 고객의 시스템 안에서 직접 코드를 짓는다. Solutions architect 는 고객 인프라에서 코드를 거의 짜지 않는다는 점에서 갈린다. | The Pragmatic Engineer [출처](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers), Anthropic FDE [출처](https://job-boards.greenhouse.io/anthropic/jobs/5391016008) |
| Agent engineer | 그 가운데 agent 라는 산출물에 좁힌 자리. 고객과 함께 agent 를 설계·구축·배포하고, 비결정적인 동작을 evals 로 다잡는다. | Sierra [출처](https://sierra.ai/blog/meet-the-ai-agent-engineer), Latent Space [출처](https://latent.space/p/agent) |
| Prompt engineer | swyx 는 이 이름이 새 구조를 담기에 너무 좁다고 봤다. 12개 board 의 3,742건 가운데 제목에 "Prompt Engineer"가 든 공고는 0건이었다. | swyx [출처](https://latent.space/p/ai-engineer) |

- **이런 조건을 단 출처도 있다**
  - Sierra 는 agent engineer 가 먼저 "strong software engineers"여야 한다고 하면서도, 다른 engineering 직무와 다른 점으로 "AI agents are nondeterministic and built on tools uncommon in modern software stacks."를 들었다(Natalie Meurer).
  - LangChain 은 agent engineering 이 새 직무가 아니라 product · engineering · data science 세 기술을 기존 팀이 나눠 맡는 일이라고 했다. 직무 이름으로 쓰는 Sierra 와 갈린다.
  - Chip Huyen 은 Anton Bacaj 의 말 "AI engineering is just software engineering with AI models thrown in the stack."을 인용하며, interface 와 application 개발 비중이 커져 AI engineering 이 full-stack 개발에 가까워진다고 했다.
  - 라이너는 같은 일을 "AX Engineer"라고 부른다. "AX Engineer는 고객의 업무 프로세스를 에이전트가 실행 가능한 제품과 Company OS로 치환할 수 있는 사람으로 정의합니다." — Kai Shin(라이너의 첫 AX Engineer, ML Engineer 출신), 2026-05-12 [출처](https://liner.com/ko/blog/liner-axee-kai)
  - Anthropic 에는 2026년에 "Prompt Engineer, Agent Prompts & Evals"라는 공고가 있었다고 공고 수집 사이트들이 적었으나, 2026-11-30 의 Anthropic board 에는 없었다. 원문은 확인하지 못했다.
- **그대로 믿기 전에** — FDE 와 같다는 말은 한 사람(Gergely Orosz)의 글이고, 그 글이 본 agent engineer 는 Sierra 하나다. Sierra · Decagon · Scale 은 고객 대면 agent 를 파는 회사라, 이 회사들의 agent engineer 가 FDE 를 닮은 것은 사업 모양 때문일 수 있다. GM·현대오토에버·현대캐피탈처럼 사내 agent 를 만드는 회사의 공고는 고객 대면이 약하고, 사내 platform 팀이나 현업과 맞추는 일로 적혀 있다. 직무별 표는 출처의 말을 이 문서가 한 줄로 줄인 것이다.

## 4. 이름을 만든 사람들의 정의

### 주장: "AI engineer"는 swyx 가 2023년에 이름 붙였고, agent engineering 은 그 안에서 2025년에 가장 뜨거운 갈래로 불렸다

- **출처들은** 시간 순서로 이어진다(4곳). swyx 는 2023년에 AI engineer 를 foundation model 을 production 에 올리는 software engineer 로 이름 붙였다. 2024년에 Sierra 가 agent engineer 를 그 하위 갈래로 놓았다. 2025년에 swyx 의 AI Engineer Summit 은 하루를 Agent Engineering 에 썼다. 2026년에는 Willison 과 Karpathy 가 "agentic engineering"을 coding agent 쓰는 일의 이름으로 썼다.
- **swyx 의 말** — AI Engineer 를 "the emerging (and least cringe) version of this role"이라 불렀고, Karpathy 의 말 "In numbers, there's probably going to be significantly more AI Engineers than there are ML engineers / LLM engineers."를 인용했다. — Latent Space, "The Rise of the AI Engineer", 2023-06-30 [출처](https://latent.space/p/ai-engineer)
- **Chip Huyen 의 말** — 이름을 고른 까닭으로, foundation model 위에서 만드는 사람들이 자기 일을 가장 많이 부른 이름이 'AI Engineering'이었다고 적었다. — "The AI Engineering Stack", 2025-05-20 [출처](https://newsletter.pragmaticengineer.com/p/the-ai-engineering-stack)
- **그대로 믿기 전에** — "AI agent engineer"라는 이름을 처음 쓴 사람을 가리킨 출처는 찾지 못했다. Sierra 글(2024-07)이 찾은 것 가운데 가장 이르다. Latent Space 의 2023·2025년 글은 byline 이 "Latent Space"이고 1인칭으로 쓰였다. 여러 보도가 swyx 의 글이라고 적지만, 글 자체는 저자 이름을 따로 달지 않았다.

## 찾지 못한 것

- "AI agent engineer" 또는 "AI 에이전트 엔지니어" 제목으로 coding agent 를 써서 engineering 하는 일을 맡긴 공고. 영어 8건, 한국어 7건, 12개 board 96건 가운데 없었다.
- 한국 실무자가 "에이전트 엔지니어"라는 직무를 이름 붙여 정의한 글. 라이너의 "AX Engineer" 글만 찾았고, 검색에 걸린 다른 한국어 글은 개인 blog·학습 사이트라 출처로 쓰지 않았다.
- NAVER 공고의 담당 업무, Google Staff Applied AI Agent Engineer 의 본문, GE Vernova·Zoom 공고(404).
- Karpathy 의 "agentic engineering" X 글 원문.
- Andrew Ng 등 다른 이름 있는 사람의 직무 정의. 찾아보지 않았다.
