"use strict";

const storage = {
  read(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  write(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The course remains usable when browser storage is unavailable.
    }
  },
};

function readSelection(key) {
  try {
    const value = JSON.parse(storage.read(key));
    return new Set(Array.isArray(value) ? value.map(String) : []);
  } catch {
    return new Set();
  }
}

const progressKey = "android-ai-lab-progress";
const checklistKey = "android-ai-lab-checklist";
const completed = readSelection(progressKey);
const checked = readSelection(checklistKey);
const lessonBoxes = [...document.querySelectorAll("[data-done]")];
const progress = document.querySelector("#progress");
const count = document.querySelector("#count");

function updateProgress() {
  const total = lessonBoxes.filter((box) => box.checked).length;
  progress.value = total;
  count.textContent = `${total} / ${lessonBoxes.length}`;
}

function trackCheckbox(box, selected, id, key, update) {
  box.checked = selected.has(id);
  update();
  box.addEventListener("change", () => {
    if (box.checked) {
      selected.add(id);
    } else {
      selected.delete(id);
    }
    storage.write(key, JSON.stringify([...selected]));
    update();
  });
}

for (const box of lessonBoxes) {
  const id = box.dataset.done;
  const navItem = document.querySelector(`[data-index="${id}"]`);
  trackCheckbox(box, completed, id, progressKey, () => {
    navItem.classList.toggle("done", box.checked);
    const title = document.getElementById(`title-${id}`).textContent;
    if (box.checked) {
      navItem.setAttribute("aria-label", `${id}. ${title}. Пройдено`);
    } else {
      navItem.removeAttribute("aria-label");
    }
    updateProgress();
  });
}

for (const box of document.querySelectorAll("[data-check]")) {
  trackCheckbox(box, checked, box.dataset.check, checklistKey, () => {});
}

const themeButton = document.querySelector("#theme");
const themeKey = "android-ai-lab-theme";
const colorScheme = matchMedia("(prefers-color-scheme: dark)");
let chosenTheme = storage.read(themeKey);

function applyTheme() {
  const dark = chosenTheme === "dark" || (chosenTheme !== "light" && colorScheme.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
}

themeButton.addEventListener("click", () => {
  chosenTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  storage.write(themeKey, chosenTheme);
  applyTheme();
});
colorScheme.addEventListener("change", applyTheme);
applyTheme();

const sidebar = document.querySelector("#sidebar");
const menu = document.querySelector("#menu");
const mobileLayout = matchMedia("(max-width: 760px)");

for (const table of document.querySelectorAll("main table")) {
  const wrapper = document.createElement("div");
  wrapper.className = "table-scroll";
  const article = table.closest("article");
  if (article) {
    wrapper.setAttribute("role", "region");
    wrapper.setAttribute("aria-label", table.caption?.textContent || article.querySelector("h2")?.textContent || "Таблиця");
  }
  table.before(wrapper);
  wrapper.append(table);
  const measure = () => {
    if (wrapper.scrollWidth > wrapper.clientWidth) wrapper.tabIndex = 0;
    else wrapper.removeAttribute("tabindex");
  };
  new ResizeObserver(measure).observe(wrapper);
}

function showMenu(open) {
  sidebar.classList.toggle("is-open", open);
  menu.setAttribute("aria-expanded", String(open));
  if (open) {
    updateCurrentSection();
    revealCurrentLink();
  }
}

menu.addEventListener("click", () => showMenu(menu.getAttribute("aria-expanded") === "false"));
mobileLayout.addEventListener("change", () => showMenu(false));
document.addEventListener("pointerdown", event => {
  if (sidebar.classList.contains("is-open") && !sidebar.contains(event.target) && !menu.contains(event.target)) {
    showMenu(false);
  }
});
menu.addEventListener("keydown", event => {
  if (event.key === "Escape" && sidebar.classList.contains("is-open")) showMenu(false);
});
sidebar.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
    showMenu(false);
    menu.focus();
  }
});

const feedback = document.querySelector("#feedback");

async function copyPrompt(button) {
  const prompt = button.closest(".prompt").querySelector("pre");
  try {
    await navigator.clipboard.writeText(prompt.textContent.trim());
    feedback.textContent = "Текст скопійовано";
    button.textContent = "Скопійовано";
    clearTimeout(button.copyReset);
    button.copyReset = setTimeout(() => {
      button.textContent = "Копіювати";
      feedback.textContent = "";
    }, 1600);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(prompt);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = "Текст виділено";
    feedback.textContent = "Текст виділено. Скористайся системною командою копіювання.";
  }
}
for (const button of document.querySelectorAll(".copy")) {
  button.addEventListener("click", () => copyPrompt(button));
}

const routeForm = document.querySelector("#route-form");
const routeResult = document.querySelector("#route-result");

function routeLink(text, id) {
  return `<a href="#lesson-${id}">${text}</a>`;
}

function updateRoute() {
  const cloud = routeForm.elements.build.value === "cloud";
  const android = routeForm.elements.device.value === "android";
  const play = routeForm.elements.goal.value === "play";
  const start = cloud
    ? `Почни з ${routeLink("Android у Google AI Studio", 3)}. Для локальної збірки ${routeLink("склонуй репозиторій GitHub або відкрий ZIP у Studio", 4)}.`
    : `Встанови ${routeLink("Android Studio", 2)}, створи Empty Activity і дай агенту ${routeLink("промпт із розділу про перший проєкт", 3)}.`;
  const test = android
    ? `Перевір застосунок на ${routeLink("фізичному Android", 5)}.`
    : `Перевір застосунок у ${routeLink("віртуальному Android", 6)}. Для перевірки пристрою в новому особистому акаунті Play може знадобитися реальний Android.`;
  const deliver = play
    ? `Збери ${routeLink("підписаний AAB", 13)}, пройди ${routeLink("реєстрацію", 15)} та ${routeLink("тестові канали й публікацію", 17)}.`
    : `Збери ${routeLink("підписаний APK", 13)} й пошир його через ${routeLink("GitHub Releases або інший канал", 14)}.`;

  routeResult.innerHTML = `<ol><li>${start}</li><li>${test}</li><li>${deliver}</li></ol>`;
}
routeForm.addEventListener("change", updateRoute);
updateRoute();

const search = document.querySelector("#search");
const searchForm = document.querySelector("#search-form");
const course = document.querySelector("#course");
const searchView = document.querySelector("#search-view");
const searchResults = document.querySelector("#search-results");
const searchStatus = document.querySelector("#search-status");

function normalize(text) {
  return text.toLocaleLowerCase("uk").replace(/[’ʼ‘]/g, "'").replace(/\s+/g, " ").trim();
}

const searchIndex = [...course.querySelectorAll(".hero, .intro, .lesson, .resource")].map((section) => {
  const heading = section.querySelector("h1, h2");
  const blocks = [...section.querySelectorAll("p, li, dt, dd, th, td, pre, summary, option, label, img[alt]")];
  return {
    title: heading.textContent,
    target: section.id || "top",
    text: normalize(section.textContent + " " + blocks.filter((block) => block.tagName === "IMG").map((block) => block.alt).join(" ")),
    blocks,
  };
});

function addResult(entry, terms) {
  const block = entry.blocks.find((item) => terms.some((term) => normalize(item.alt || item.textContent).includes(term)));
  const match = block ? (block.alt || block.textContent).trim().replace(/\s+/g, " ") : "";
  const offset = Math.max(0, normalize(match).indexOf(terms[0]) - 66);
  const row = document.createElement("li");
  const link = document.createElement("a");
  link.href = `#${block?.closest("details")?.id || entry.target}`;
  link.textContent = entry.title;
  row.append(link);
  if (match) {
    const snippet = document.createElement("p");
    snippet.textContent = `${offset ? "…" : ""}${match.slice(offset, offset + 190)}${match.length > offset + 190 ? "…" : ""}`;
    row.append(snippet);
  }
  searchResults.append(row);
}

function updateSearch() {
  const query = normalize(search.value);
  searchView.hidden = !query;
  course.hidden = Boolean(query);
  scheduleSectionUpdate();
  searchResults.replaceChildren();
  if (!query) {
    searchStatus.textContent = "";
    return;
  }
  const terms = query.split(" ");
  const matches = searchIndex.filter((entry) => terms.every((term) => entry.text.includes(term)));
  searchStatus.textContent = matches.length ? `Знайдено розділів: ${matches.length}` : "Нічого не знайдено. Спробуй інше слово.";
  for (const entry of matches) {
    addResult(entry, terms);
  }
}

search.addEventListener("input", updateSearch);
search.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && search.value) {
    search.value = "";
    updateSearch();
  }
});
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchResults.querySelector("a")?.focus();
});

const sectionLinks = [...sidebar.querySelectorAll('nav a[href^="#"]')].reverse().map((link) => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));
let currentLink;
let sectionFrame;

function revealCurrentLink() {
  if (!currentLink || !sidebar.clientHeight) return;
  const item = currentLink.getBoundingClientRect();
  const panel = sidebar.getBoundingClientRect();
  const top = panel.top + sidebar.clientTop;
  const bottom = top + sidebar.clientHeight;
  if (item.top < top) {
    sidebar.scrollTop += item.top - top;
  } else if (item.bottom > bottom) {
    sidebar.scrollTop += item.bottom - bottom;
  }
}

function updateCurrentSection() {
  const root = document.documentElement;
  const readingLine = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) + 1;
  const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= root.scrollHeight;
  const visibleSection = atBottom ? sectionLinks[0] : sectionLinks.find(({ section }) =>
    section.getBoundingClientRect().top <= readingLine
  );
  const nextLink = course.hidden ? undefined : visibleSection?.link;

  if (nextLink === currentLink) return;
  currentLink?.removeAttribute("aria-current");
  currentLink = nextLink;
  currentLink?.setAttribute("aria-current", "location");
  revealCurrentLink();
}

function scheduleSectionUpdate() {
  if (sectionFrame) return;
  sectionFrame = requestAnimationFrame(() => {
    sectionFrame = undefined;
    updateCurrentSection();
  });
}

function openLinkedDetails() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.tagName === "DETAILS") target.open = true;
  scheduleSectionUpdate();
}

window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
window.addEventListener("resize", scheduleSectionUpdate);
window.addEventListener("pageshow", openLinkedDetails);
course.addEventListener("toggle", scheduleSectionUpdate, true);

function resetSearch() {
  if (search.value) {
    search.value = "";
    updateSearch();
  }
}

window.addEventListener("hashchange", () => {
  resetSearch();
  openLinkedDetails();
});
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return;
  }
  resetSearch();
  showMenu(false);
  const destination = document.getElementById(link.hash.slice(1));
  if (destination?.tagName === "DETAILS") {
    destination.open = true;
  }
  if (destination && (sidebar.contains(link) || searchView.contains(link))) {
    const focusTarget = destination.querySelector("summary") && destination.tagName === "DETAILS"
      ? destination.querySelector("summary")
      : destination;
    if (focusTarget === destination) {
      focusTarget.tabIndex = -1;
    }
    requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
  }
});
openLinkedDetails();
