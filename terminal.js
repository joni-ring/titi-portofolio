"use strict";

const hint = [
  "team · brand · guide  캐릭터 이야기 열기",
  "why  보안을 배우는 이유  /  lab  만들고 싶은 서비스  /  help  명령어 보기  /  clear  화면 지우기",
  "티티 일러스트를 선택하거나 명령어를 입력하고 Enter를 누르세요.",
];

const message = document.querySelector("#message");
const input = document.querySelector("#command");
const terminal = document.querySelector("#terminal");
const switcher = document.querySelector(".switcher");
const buttons = document.querySelectorAll("[data-command]");
const stories = document.querySelectorAll(".story");
const why = [
  "낯선 도시에서는 숙소로 가는 길 하나가 그 순간 가장 필요한 정보일 수 있어요.",
  "저도 누군가가 알려준 덕분에 어려움을 해결한 적이 있어요.",
  "막막한 순간에 곁에서 함께 살피고 스스로 할 수 있는 일을 알려주고 싶어 SK쉴더스에서 보안을 배우고 있어요.",
];
const lab = [
  "보안 리모컨 · 아이디어 단계",
  "이미 내 정보가 누군가에게 알려졌다면, 지금 나는 무엇을 할 수 있을까?",
  "내 계정과 기기에 누가 접근하는지 살펴보고 원하지 않는 공유를 직접 멈추는 앱을 구상하고 있어요.",
  "개인과 소규모 사업자가 위험의 이유를 이해하고 필요할 때 도움을 요청할 수 있도록 돕고 싶어요.",
];
const messages = new Map([
  ["help", hint.join("\n")],
  ["why", why.join("\n")],
  ["lab", lab.join("\n")],
  ["clear", ""],
]);

function execute(value) {
  const command = value.trim().toLowerCase();
  if (!command) return;
  const current = Array.from(stories).find(story => story.id === "story-" + command);
  for (const story of stories) story.hidden = story !== current;
  switcher.hidden = !current;
  message.hidden = Boolean(current);
  message.textContent = current ? "" : messages.get(command) ?? "등록된 명령어가 없어요. help를 입력해 주세요.";
  for (const button of buttons) {
    const selected = button.dataset.command === command;
    button.setAttribute("aria-pressed", String(selected));
    button.closest(".card")?.toggleAttribute("data-active", selected);
  }
  if (current) {
    terminal.focus({preventScroll: true});
    terminal.scrollIntoView({block: "center"});
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => execute(button.dataset.command));
}

document.querySelector("#back").addEventListener("click", () => {
  const selected = document.querySelector('.character-pick[aria-pressed="true"]');
  selected?.focus({preventScroll: true});
  document.querySelector("#characters").scrollIntoView({block: "start"});
});

document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  execute(input.value);
  input.value = "";
});
