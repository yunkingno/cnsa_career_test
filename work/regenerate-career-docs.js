const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const htmlPath = path.join(root, "outputs", "chungnam-samsung-career-test.html");
const html = fs.readFileSync(htmlPath, "utf8");
const qBlock = html.slice(html.indexOf("const questions = ["), html.indexOf("const displayOrders"));
const questions = new Function(`${qBlock}\nreturn questions;`)();

const typeNames = {
  R: "현실형",
  I: "탐구형",
  A: "예술형",
  S: "사회형",
  E: "진취형",
  C: "관습형"
};

const valueNames = {
  contribution: "도움·공헌",
  stability: "안정·예측가능성",
  growth: "성장·도전",
  autonomy: "자율·내 방식"
};

const environmentNames = {
  solo: "개인집중형",
  team: "협업소통형",
  field: "현장체험형",
  creative: "창의자율형",
  structured: "체계정리형"
};

const solvingNames = {
  action: "실행시도형",
  analysis: "원인분석형",
  reframing: "관점전환형",
  organizing: "정리계획형",
  help_seeking: "질문협력형",
  recovery: "회복조절형"
};

function scoreText(scoreMap) {
  return Object.entries(scoreMap).map(([key, value]) => `${key} +${value}`).join(", ");
}

function qaDoc() {
  const lines = ["# 충남삼성고 진로 적성 테스트 질문·답변 세트", ""];
  questions.forEach((q, index) => {
    lines.push(`## ${index + 1}. ${q.scene}`, "");
    lines.push(`시간: ${q.time}`, "");
    lines.push(`질문: ${q.text}`, "");
    q.options.forEach((option, optionIndex) => {
      lines.push(`${optionIndex + 1}. ${option.text}`);
    });
    lines.push("");
  });
  return lines.join("\n");
}

function scoringDoc() {
  const lines = [
    "# 충남삼성고 진로 적성 테스트 문항별 점수표",
    "",
    "## 코드 안내",
    "",
    "RIASEC 직업흥미:",
    "",
    "| 코드 | 의미 |",
    "|---|---|",
    ...Object.entries(typeNames).map(([code, name]) => `| ${code} | ${name} |`),
    "",
    "직업가치:",
    "",
    "| 코드 | 의미 |",
    "|---|---|",
    ...Object.entries(valueNames).map(([code, name]) => `| ${code} | ${name} |`),
    "",
    "업무환경 선호:",
    "",
    "| 코드 | 의미 |",
    "|---|---|",
    ...Object.entries(environmentNames).map(([code, name]) => `| ${code} | ${name} |`),
    "",
    "문제해결 방식:",
    "",
    "| 코드 | 의미 |",
    "|---|---|",
    ...Object.entries(solvingNames).map(([code, name]) => `| ${code} | ${name} |`),
    ""
  ];

  questions.forEach((q, index) => {
    lines.push(`## ${index + 1}. ${q.scene}`, "");
    lines.push(`질문: ${q.text}`, "");
    lines.push("| 선택지 | 답변 | RIASEC 점수 | 직업가치 점수 | 업무환경 | 문제해결 |");
    lines.push("|---|---|---|---|---|---|");
    q.options.forEach((option, optionIndex) => {
      lines.push(`| ${optionIndex + 1} | ${option.text} | ${scoreText(option.scores)} | ${scoreText(option.values)} | ${scoreText(option.environment)} | ${scoreText(option.solving)} |`);
    });
    lines.push("");
  });
  return lines.join("\n");
}

fs.writeFileSync(path.join(root, "outputs", "career-test-question-answer-sets.md"), qaDoc(), "utf8");
fs.writeFileSync(path.join(root, "outputs", "career-test-scoring-table.md"), scoringDoc(), "utf8");
