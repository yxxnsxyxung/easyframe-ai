const passageInput = document.querySelector("#passage");
const statusMessage = document.querySelector("#status");
const guidePanel = document.querySelector("#guide-panel");
const guideContent = document.querySelector("#guide-content");

function clearGuide() {
  guidePanel.hidden = true;
  guideContent.replaceChildren();
}

function loadExample() {
  passageInput.value = sampleGuide.passage;
  clearGuide();
  statusMessage.textContent = "예시 지문을 불러왔어요. 학습 정리본 만들기를 눌러 보세요.";
}

function handlePassageInput() {
  clearGuide();
  statusMessage.textContent = "지문이 수정됐어요. 샘플을 확인하려면 예시 지문을 사용하세요.";
}

function createGuide() {
  const passage = passageInput.value.trim();

  if (!passage) {
    clearGuide();
    statusMessage.textContent = "먼저 예시 지문을 불러오거나 입력해 주세요.";
    return;
  }

  if (passage !== sampleGuide.passage) {
    clearGuide();
    statusMessage.textContent = "입력한 지문은 예시와 달라요. 현재는 예시 지문에 대한 샘플만 제공해요.";
    return;
  }

  renderGuide(sampleGuide);
  statusMessage.textContent = "예시 지문에 맞춰 준비한 샘플 정리본을 표시했어요.";
}

function addText(parent, tag, text, language) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (language) element.lang = language;
  parent.append(element);
  return element;
}

function addSection(parent, title) {
  const section = document.createElement("section");
  addText(section, "h3", title);
  parent.append(section);
  return section;
}

function renderGuide(guide) {
  guideContent.replaceChildren();

  const original = addSection(guideContent, "지문 원문");
  addText(original, "p", guide.passage, "en").className = "passage-text";

  const topic = addSection(guideContent, "1. Topic / Claim / Main Idea");
  addText(topic, "p", `주제 · ${guide.topic.subject}`);
  addText(topic, "p", `주장 · ${guide.topic.claim}`);
  addText(topic, "p", `요지 · ${guide.topic.mainIdea}`);

  const keySentence = addSection(guideContent, "2. Key Sentence");
  addText(keySentence, "p", guide.keySentence.english, "en");
  addText(keySentence, "p", guide.keySentence.korean);

  const structure = addSection(guideContent, "3. Structure");
  const steps = document.createElement("ol");
  guide.structure.forEach((step) => addText(steps, "li", step));
  structure.append(steps);

  const summary = addSection(guideContent, "4. One-line Summary");
  addText(summary, "p", guide.summary);

  const vocabulary = addSection(guideContent, "5. Vocabulary");
  guide.vocabulary.forEach(({ word, meaning, synonyms }) => {
    addText(vocabulary, "p", `${word} · ${meaning} · 유의어 ${synonyms.join(", ")}`);
  });

  const writing = addSection(guideContent, "8. 한 줄 영작");
  addText(writing, "p", `연습 문제 · ${guide.writing.prompt}`);
  addText(writing, "p", "교사용 예시 답안");
  addText(writing, "p", guide.writing.modelAnswer, "en");

  guidePanel.hidden = false;
}

document.querySelector("#load-example").addEventListener("click", loadExample);
document.querySelector("#create-guide").addEventListener("click", createGuide);
passageInput.addEventListener("input", handlePassageInput);
