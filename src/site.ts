export const author = {
  realName: "유원우",
  id: "uwonu606",
  profileUrl: "https://github.com/uwonu606",
  about:
    "에이전트를 쓰며 느낀 불편을 고치는 에이전트와 도구를 만들고, 이를 제품으로 내놓는 AI agent engineer 가 되려 한다.",
};

export const articleKinds = ["notes", "work", "products"] as const;
export type ArticleKind = (typeof articleKinds)[number];
