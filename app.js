"use strict";

const STORAGE_KEY = "chaptertick-progress-v1";
const booksContainer = document.querySelector("#books");
const importFileInput = document.querySelector("#import-file");
const statusMessage = document.querySelector("#status-message");

let progress = loadProgress();

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function getAllChapters(book) {
  const chapters = [];

  function visitSection(section, parentPath) {
    const sectionPath = [...parentPath, section.id];

    (section.sections || []).forEach((childSection) => {
      visitSection(childSection, sectionPath);
    });

    (section.chapters || []).forEach((chapter) => {
      chapters.push({
        chapter,
        path: [book.id, ...sectionPath, chapter.id].join("/")
      });
    });
  }

  (book.sections || []).forEach((section) => visitSection(section, []));
  return chapters;
}

function isChapterComplete(bookId, chapterPath, currentProgress = progress) {
  return Boolean(currentProgress[bookId] && currentProgress[bookId][chapterPath]);
}

function getCompletedCount(book, currentProgress = progress) {
  return getAllChapters(book).filter(({ path }) => isChapterComplete(book.id, path, currentProgress)).length;
}

function getTotalCount(book) {
  return getAllChapters(book).length;
}

function getPercent(completed, total) {
  return total === 0 ? 0 : Math.round((completed / total) * 100);
}

function getSectionProgress(section, bookId, parentPath = [], currentProgress = progress) {
  const chapters = [];
  const sectionPath = [...parentPath, section.id];

  function visitSection(currentSection, currentPath) {
    (currentSection.sections || []).forEach((childSection) => {
      visitSection(childSection, [...currentPath, childSection.id]);
    });

    (currentSection.chapters || []).forEach((chapter) => {
      chapters.push([bookId, ...currentPath, chapter.id].join("/"));
    });
  }

  visitSection(section, sectionPath);
  const completed = chapters.filter((path) => isChapterComplete(bookId, path, currentProgress)).length;
  const total = chapters.length;

  return {
    completed,
    total,
    percent: getPercent(completed, total),
    isComplete: total > 0 && completed === total
  };
}

function getValidChapterPaths() {
  return new Map(
    BOOKS.map((book) => [
      book.id,
      new Set(getAllChapters(book).map(({ path }) => path))
    ])
  );
}

function normalizeProgress(candidate) {
  if (!isPlainObject(candidate)) {
    throw new Error("Progress data must be a JSON object.");
  }

  const validPaths = getValidChapterPaths();
  const normalized = {};

  Object.entries(candidate).forEach(([bookId, completedChapters]) => {
    if (!validPaths.has(bookId) || !isPlainObject(completedChapters)) {
      throw new Error(`Progress data contains an unknown or invalid book: ${bookId}.`);
    }

    Object.entries(completedChapters).forEach(([storedPath, isComplete]) => {
      if (isComplete !== true) {
        throw new Error("Progress entries must contain completed chapter IDs only.");
      }

      const chapterPath = storedPath.startsWith(`${bookId}/`)
        ? storedPath
        : `${bookId}/${storedPath}`;

      if (!validPaths.get(bookId).has(chapterPath)) {
        throw new Error(`Progress data contains an unknown chapter: ${storedPath}.`);
      }

      normalized[bookId] ||= {};
      normalized[bookId][chapterPath] = true;
    });
  });

  return normalized;
}

function loadProgress() {
  const savedProgress = localStorage.getItem(STORAGE_KEY);

  if (!savedProgress) {
    return {};
  }

  try {
    return normalizeProgress(JSON.parse(savedProgress));
  } catch (error) {
    console.warn("Ignoring invalid ChapterTick progress data.", error);
    return {};
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function createElement(tagName, options = {}) {
  const element = document.createElement(tagName);

  if (options.className) {
    element.className = options.className;
  }

  if (options.text !== undefined) {
    element.textContent = options.text;
  }

  return element;
}

function createProgressBar(percent, className = "bar") {
  const bar = createElement("div", { className });
  const fill = createElement("div", { className: "bar-fill" });

  bar.setAttribute("role", "progressbar");
  bar.setAttribute("aria-label", `${percent} percent completed`);
  bar.setAttribute("aria-valuemin", "0");
  bar.setAttribute("aria-valuemax", "100");
  bar.setAttribute("aria-valuenow", String(percent));
  fill.style.width = `${percent}%`;
  bar.append(fill);

  return bar;
}

function createChapterRow(chapter, bookId, sectionPath) {
  const chapterPath = [bookId, ...sectionPath, chapter.id].join("/");
  const isComplete = isChapterComplete(bookId, chapterPath);
  const listItem = createElement("li");
  const button = createElement("button", {
    className: `chapter-button${isComplete ? " is-complete" : ""}`
  });
  const marker = createElement("span", {
    className: "chapter-mark",
    text: isComplete ? "[x]" : "[ ]"
  });
  const title = createElement("span", {
    className: "chapter-title",
    text: chapter.title
  });

  button.type = "button";
  button.dataset.action = "toggle-chapter";
  button.dataset.bookId = bookId;
  button.dataset.chapterPath = chapterPath;
  button.setAttribute(
    "aria-label",
    `Mark ${chapter.title} as ${isComplete ? "incomplete" : "complete"}`
  );
  button.append(marker, title);
  listItem.append(button);

  return listItem;
}

function createSection(section, bookId, parentPath = []) {
  const sectionPath = [...parentPath, section.id];
  const sectionProgress = getSectionProgress(section, bookId, parentPath);
  const block = createElement("section", { className: "section-block" });
  const header = createElement("header", { className: "section-header" });
  const titleRow = createElement("div", { className: "section-title-row" });
  const title = createElement("h3", { className: "section-title" });
  const marker = createElement("span", {
    className: "section-mark",
    text: sectionProgress.isComplete ? "[x]" : "[ ]"
  });
  const titleText = createElement("span", { text: section.title });
  const percent = createElement("span", {
    className: "section-percent",
    text: `${sectionProgress.percent}%`
  });
  const count = createElement("p", {
    className: "section-count",
    text: `${sectionProgress.completed} / ${sectionProgress.total} chapters done`
  });
  const content = createElement("div", { className: "section-content" });

  title.append(marker, titleText);
  titleRow.append(title, percent);
  header.append(titleRow, count, createProgressBar(sectionProgress.percent, "bar mini-bar"));
  block.append(header);

  if (section.sections && section.sections.length > 0) {
    const nestedSections = createElement("div", { className: "section-list" });
    section.sections.forEach((childSection) => {
      nestedSections.append(createSection(childSection, bookId, sectionPath));
    });
    content.append(nestedSections);
  }

  if (section.chapters && section.chapters.length > 0) {
    const chapterList = createElement("ul", { className: "chapter-list" });
    section.chapters.forEach((chapter) => {
      chapterList.append(createChapterRow(chapter, bookId, sectionPath));
    });
    content.append(chapterList);
  }

  if (content.childElementCount > 0) {
    block.append(content);
  }

  return block;
}

function createActionButton(label, action, bookId) {
  const button = createElement("button", {
    className: "text-button",
    text: label
  });

  button.type = "button";
  button.dataset.action = action;
  button.dataset.bookId = bookId;

  return button;
}

function createBookCard(book) {
  const completed = getCompletedCount(book);
  const total = getTotalCount(book);
  const percent = getPercent(completed, total);
  const card = createElement("article", { className: "book-card" });
  const heading = createElement("header", { className: "book-heading" });
  const headingText = createElement("div");
  const title = createElement("h2", { className: "book-title", text: book.title });
  const meta = createElement("p", {
    className: "book-meta",
    text: `${book.author} · ${book.status.charAt(0).toUpperCase()}${book.status.slice(1)}`
  });
  const percentText = createElement("div", {
    className: "book-percent",
    text: `${percent}%`
  });
  const bookProgress = createElement("div", { className: "book-progress" });
  const count = createElement("p", {
    className: "progress-copy",
    text: `${completed} / ${total} chapters done`
  });
  const sections = createElement("div", { className: "section-list" });
  const actions = createElement("div", { className: "book-actions" });
  const markNextButton = createActionButton("Mark next chapter", "mark-next", book.id);
  const resetButton = createActionButton("Reset book", "reset-book", book.id);

  headingText.append(title, meta);
  heading.append(headingText, percentText);
  bookProgress.append(createProgressBar(percent), count);
  book.sections.forEach((section) => sections.append(createSection(section, book.id)));
  markNextButton.disabled = completed === total;
  actions.append(markNextButton, resetButton);
  card.append(heading, bookProgress, sections, actions);

  return card;
}

function render() {
  booksContainer.replaceChildren(...BOOKS.map(createBookCard));
}

function toggleChapter(bookId, chapterPath) {
  progress[bookId] ||= {};

  if (progress[bookId][chapterPath]) {
    delete progress[bookId][chapterPath];
  } else {
    progress[bookId][chapterPath] = true;
  }

  if (Object.keys(progress[bookId]).length === 0) {
    delete progress[bookId];
  }

  saveProgress();
  render();
}

function markNextChapter(bookId) {
  const book = BOOKS.find(({ id }) => id === bookId);
  const nextChapter = book && getAllChapters(book).find(({ path }) => !isChapterComplete(bookId, path));

  if (!nextChapter) {
    return;
  }

  progress[bookId] ||= {};
  progress[bookId][nextChapter.path] = true;
  saveProgress();
  render();
  setStatus(`Marked ${nextChapter.chapter.title} as complete.`);
}

function resetBook(bookId) {
  const book = BOOKS.find(({ id }) => id === bookId);

  if (!book || !window.confirm(`Reset all progress for ${book.title}?`)) {
    return;
  }

  delete progress[bookId];
  saveProgress();
  render();
  setStatus(`Reset progress for ${book.title}.`);
}

function exportProgress() {
  const blob = new Blob([`${JSON.stringify(progress, null, 2)}\n`], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "chaptertick-progress.json";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setStatus("Exported progress.");
}

async function importProgress(file) {
  try {
    const importedProgress = normalizeProgress(JSON.parse(await file.text()));
    progress = importedProgress;
    saveProgress();
    render();
    setStatus("Imported progress.");
  } catch (error) {
    window.alert(`Could not import progress. ${error.message}`);
    setStatus("Import failed.");
  } finally {
    importFileInput.value = "";
  }
}

function clearAllProgress() {
  if (!window.confirm("Clear all ChapterTick progress?")) {
    return;
  }

  progress = {};
  localStorage.removeItem(STORAGE_KEY);
  render();
  setStatus("Cleared all progress.");
}

function setStatus(message) {
  statusMessage.textContent = message;
}

booksContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  if (button.dataset.action === "toggle-chapter") {
    toggleChapter(button.dataset.bookId, button.dataset.chapterPath);
  }

  if (button.dataset.action === "mark-next") {
    markNextChapter(button.dataset.bookId);
  }

  if (button.dataset.action === "reset-book") {
    resetBook(button.dataset.bookId);
  }
});

document.querySelector("#export-progress").addEventListener("click", exportProgress);
document.querySelector("#import-progress").addEventListener("click", () => importFileInput.click());
document.querySelector("#clear-progress").addEventListener("click", clearAllProgress);
importFileInput.addEventListener("change", () => {
  if (importFileInput.files[0]) {
    importProgress(importFileInput.files[0]);
  }
});

render();
