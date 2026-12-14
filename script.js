const textInput = document.querySelector("#text-input");
const wordsOutput = document.querySelector("#words");
const charactersOutput = document.querySelector("#characters");
const noSpacesOutput = document.querySelector("#characters-no-space");
const readingTimeOutput = document.querySelector("#reading-time");
const feedback = document.querySelector("#feedback");

function updateStats() {
  const value = textInput.value;
  const words = value.trim() ? value.trim().split(/\s+/u).length : 0;
  const minutes = Math.ceil(words / 200);

  wordsOutput.textContent = words.toLocaleString("pt-PT");
  charactersOutput.textContent = value.length.toLocaleString("pt-PT");
  noSpacesOutput.textContent = value.replace(/\s/gu, "").length.toLocaleString("pt-PT");
  readingTimeOutput.textContent = `${minutes} min`;
}

function showFeedback(message) {
  feedback.textContent = message;
}

textInput.addEventListener("input", updateStats);

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    if (action === "upper") textInput.value = textInput.value.toLocaleUpperCase("pt-PT");
    if (action === "lower") textInput.value = textInput.value.toLocaleLowerCase("pt-PT");
    if (action === "trim") {
      textInput.value = textInput.value
        .split("\n")
        .map((line) => line.replace(/\s+/gu, " ").trim())
        .join("\n")
        .trim();
    }
    updateStats();
    showFeedback("Texto atualizado.");
  });
});

document.querySelector("#copy-button").addEventListener("click", async () => {
  if (!textInput.value) {
    showFeedback("Não há texto para copiar.");
    return;
  }
  try {
    await navigator.clipboard.writeText(textInput.value);
    showFeedback("Texto copiado para a área de transferência.");
  } catch {
    textInput.select();
    showFeedback("Selecionámos o texto. Usa Ctrl+C (ou ⌘+C) para copiar.");
  }
});

document.querySelector("#clear-button").addEventListener("click", () => {
  textInput.value = "";
  updateStats();
  showFeedback("Texto limpo.");
  textInput.focus();
});

document.querySelector("#year").textContent = new Date().getFullYear();
updateStats();
