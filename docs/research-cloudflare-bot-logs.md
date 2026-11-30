# Cloudflare Pages 에서 AI 봇 요청을 세는 길

issue #9 의 조사다. 2026-11-30 에 Cloudflare 의 공식 문서·가격 쪽을 읽었다. 출처는 각 줄 끝에 있다.

## 결론

- `*.pages.dev` 주소만으로는 정적 요청의 user-agent 를 남길 길이 없다. Pages 는 정적 요청을 Functions 없이 내보내고, Functions 로그도 남지 않는다.
- 가장 싼 길은 **Cloudflare zone 에 둔 custom domain + Logpush `http_requests` → R2** 다. Free plan 에서 되고, 개인 블로그 규모면 0원이다. 요청마다 `ClientRequestUserAgent` 와 `VerifiedBotCategory` 가 남아서, user-agent 를 흉내 낸 가짜를 가를 수 있다.
- AI Crawl Control 은 설정 없이 crawler 별 요청 수를 보여 주지만, Free plan 에서는 지난 24시간만 보이고 user-agent 로만 가른다. 주마다 세는 데는 모자라서 곁에서 훑는 데만 쓴다.
- 그래서 "재는 법"의 "서버 로그"는 위 길로 바꿔 적어야 하고, 도메인을 Cloudflare zone(nameserver 를 Cloudflare 로)으로 둔다는 전제가 붙는다.

## 길마다 견준 것

| 길 | 정적 요청이 보이나 | plan · 비용 | 남는 기간 | 가짜 user-agent 를 가르나 |
|---|---|---|---|---|
| Pages 그대로(`*.pages.dev`) | 아니다 | Free | 없음 | 아니다 |
| Pages Functions middleware 로 모든 요청을 받아 로그 | 된다. 대신 모든 요청이 Functions 호출이 된다 | Workers Free 하루 100,000 요청 | `wrangler pages deployment tail` 은 저장하지 않는다 | 직접 짜야 한다 |
| Workers Logs (Pages 를 Workers static assets 로 옮기고 `run_worker_first`) | 된다. 대신 모든 요청이 Worker 호출이 된다 | Free: 2026-12-01 부터 하루 0.5 GB | Free 7일 | 직접 짜야 한다 |
| **Logpush `http_requests` → R2** (custom domain 이 Cloudflare zone 에 proxied) | 된다 | Free 에서 self-service. 계정당 달마다 25 GB 포함, R2 저장 10 GB-month 무료 | R2 에 두는 동안 계속 | `VerifiedBotCategory` 로 가른다 |
| AI Crawl Control (zone 필요) | 된다(crawler 별 요청 수, 경로, status code) | 모든 plan | Free 는 Metrics 가 지난 24시간만 | Free 는 user-agent 로만 가른다 |
| Web Analytics | 아니다. JS beacon 으로 모은다 | 무료 | 적혀 있지 않다 | 해당 없음 |
| Analytics Engine | Worker 가 돌아야 쓴다. Workers 두 줄과 같은 제약 | 이 조사에서 가격을 보지 않았다 | 보지 않았다 | 직접 짜야 한다 |

## 근거

### Pages 는 정적 요청을 기록하지 않는다

- 정적 요청은 Functions 를 부르지 않는 요청이고, 무료·무제한이다. Functions 요청은 Workers 요청으로 센다. — [Pages Functions pricing](https://developers.cloudflare.com/pages/functions/pricing/)
- Functions 를 두면 기본으로 모든 요청이 Function 을 부르고, `_routes.json` 의 `exclude` 로 뺀 경로는 부르지 않는다. — [Functions routing](https://developers.cloudflare.com/pages/functions/routing/)
- Pages Functions 로그는 livestream 뿐이고 "Logs are not stored". 최근 5분 동안 초당 100 요청을 넘으면 보이지 않는다. — [Debugging and logging](https://developers.cloudflare.com/pages/functions/debugging-and-logging/)
- Workers static assets 도 asset 요청은 무료·무제한이고, `run_worker_first` 에 맞는 요청만 Worker 를 부른다. Free 에서 한도를 넘으면 그 요청은 asset 으로 돌아가지 않고 429 를 낸다. — [Static assets billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
- Workers Free 는 하루 100,000 요청, Paid 는 달 5 USD 에 1,000만 요청이다. — [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)
- Workers Logs 는 지금 Free 하루 200,000 event·3일, Paid 달 2,000만 event·7일이다. 2026-12-01 부터 Observability 가격으로 바뀐다. — [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/)
- 바뀐 가격은 Free 하루 0.5 GB(넘는 양은 받지 않는다)·7일, Paid billing cycle 당 50 GB·넘으면 GB 당 0.25 USD 다. Workers Logs 는 들어가고, Pages Functions 는 목록에 없다. — [Observability pricing](https://developers.cloudflare.com/observability/pricing/)

### Logpush 는 Free 에서 된다

- 2026-09-30 부터 Logpush 가 Free·Pro·Business 에서 self-service, 쓴 만큼 내는 값이 됐다. — [changelog 2026-09-30](https://developers.cloudflare.com/changelog/post/2026-09-30-logpush-usage-based-pricing/)
- 계정당 달마다 내부 목적지(R2·Pipelines) 25 GB 포함, 넘으면 GB 당 0.03 USD. 외부 목적지 25 GB 포함, 넘으면 0.10 USD. Transformations 1 GB 포함, 넘으면 0.04 USD. 목적지 서비스 값은 따로다. — [Logpush pricing](https://developers.cloudflare.com/logs/logpush/pricing/)
- R2 무료 몫은 저장 10 GB-month, Class A 100만, Class B 1,000만, egress 무료다. — [R2 pricing](https://developers.cloudflare.com/r2/pricing/)
- `http_requests` 는 zone 단위 dataset 이다. `ClientRequestUserAgent` 와 `VerifiedBotCategory` 에는 plan 제한이 적혀 있지 않고, `BotScore` 같은 필드는 Bot Management 고객만 받는다. — [http_requests fields](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/http_requests/)
- 한 기록은 압축 전 1.5~3 kB, 압축하면 100~250 byte 쯤이다. — [Logpush](https://developers.cloudflare.com/logs/logpush/)
- [추정] 한 달 30만 요청이면 압축 기준 30~75 MB 여서 25 GB·10 GB 무료 몫 안에 든다(위 크기 추정 하나로 셈했다).

### Pages 요청이 zone 을 지나려면

- apex 도메인은 Cloudflare zone 이어야 한다. subdomain 은 zone 없이 CNAME 만 걸 수 있는데, DNS-only 나 외부 DNS 면 요청이 zone 의 HTTP 설정을 지나지 않는다. proxied 면 WAF·Redirect Rules·Bot Management 설정이 plan 대로 걸린다. — [Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- 같은 쪽은 production `*.pages.dev` 를 Bulk Redirects 로 custom domain 에 돌리라고 권한다. 돌리지 않으면 `*.pages.dev` 로 온 봇 요청은 zone 로그에 남지 않는다.
- 문서는 custom domain 요청이 zone 의 Logpush·analytics 에 든다고 따로 적지 않는다. proxied 면 zone 을 지난다는 말에서 끌어낸 것이고, 올린 뒤 로그 한 줄로 확인해야 한다.

### AI Crawl Control

- 모든 plan 에서 쓴다. 도메인이 Cloudflare zone 이고 proxied 여야 한다. — [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/), [Get started](https://developers.cloudflare.com/ai-crawl-control/get-started/)
- Free 는 Metrics 가 지난 24시간만 보이고, crawler 를 user-agent 문자열로만 가른다. 더 긴 기간과 detection ID 는 Bot Management 가 있는 Enterprise 몫이다. — [Get started](https://developers.cloudflare.com/ai-crawl-control/get-started/)
- crawler·operator 별 요청 수, status code, 많이 읽힌 경로를 보여 준다. referral 은 paid plan 몫이다. — [Analyze AI traffic](https://developers.cloudflare.com/ai-crawl-control/features/analyze-ai-traffic/)

### 가짜 user-agent 가르기

- verified bot 은 Web Bot Auth 서명, 공개 IP 목록과 고정 user-agent, reverse DNS 중 하나로 자기를 밝힌 봇이고, Cloudflare 는 Web Bot Auth 와 IP 로 확인한다. — [Verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/)
- 분류에 `AI Assistant`(사용자 요청에 따라 움직이는 봇), `AI Crawler`(학습용), `AI Search`(예전 분류, 새 검색 봇은 `Search`)가 있다. — [Verified bot categories](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/categories/)
- 그래서 로그에서 user-agent 가 `GPTBot` 인데 `VerifiedBotCategory` 가 비어 있으면 가짜로 센다. [추정] 이 다섯 봇이 모두 verified bot 목록에 있는지는 이 조사에서 보지 않았다. Cloudflare Radar 의 bot 목록에서 확인할 수 있다.

## "재는 법"에 넣을 것

지금 줄: "서버 로그에서 AI 봇(…)을 센다. user-agent 만 보면 6~22% 가 가짜였다."

바꿀 줄(제안): "Cloudflare zone 에 둔 custom domain 으로 받고 `*.pages.dev` 는 그 도메인으로 돌린다. Logpush 로 `http_requests` 를 R2 에 쌓아 AI 봇(…)을 user-agent 로 세고, `VerifiedBotCategory` 가 빈 요청은 가짜로 뺀다. AI Crawl Control 은 지난 24시간을 훑는 데 쓴다."

이 줄은 `docs/open-questions.md` 의 **도메인** 물음에 전제를 하나 더한다. 도메인을 사면 nameserver 를 Cloudflare 로 두거나, 적어도 그 subdomain 을 Cloudflare zone 에서 proxied 로 걸어야 봇을 셀 수 있다. 도메인을 정하기 전 `*.pages.dev` 로만 띄우는 동안에는 봇을 세지 못한다.

## 확인하지 못한 것

- custom domain 으로 온 Pages 요청이 실제로 zone 의 `http_requests` Logpush 에 남는지. 올린 뒤 한 줄로 확인한다.
- Free plan 에서 `VerifiedBotCategory` 값이 실제로 채워지는지. 필드 설명에 plan 제한이 없을 뿐이다.
- Logpush job 의 filter 가 Transformations 값에 드는지.
- Analytics Engine 의 가격과 남는 기간.
- Free zone 의 Security Analytics 가 user-agent 를 보여 주는지와 그 기간.
