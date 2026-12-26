const THEME_KEY = "olrite-theme";

const themeButton = document.querySelector(".theme-toggle");
const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch {}
  themeButton.textContent = theme === "dark" ? "Light" : "Dark";
};
applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
themeButton.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const projectIcon = document.querySelector(".project-icon");
const projectCopy = document.querySelector(".project-copy");
const fitProjectCopy = () => {
  projectCopy.style.width = "";
  if (window.innerWidth <= 700) return;
  const paragraph = projectCopy.querySelector("p");
  const range = document.createRange();
  range.selectNodeContents(paragraph);
  const lineWidth = Math.max(...[...range.getClientRects()].map((rect) => rect.width));
  const titleWidth = projectCopy.querySelector("h3").getBoundingClientRect().width;
  const buttonWidth = projectCopy.querySelector(".project-open").getBoundingClientRect().width;
  projectCopy.style.width = `${Math.ceil(Math.max(lineWidth, titleWidth, buttonWidth))}px`;
};
const syncProjectIcon = () => {
  if (window.innerWidth <= 700) {
    projectIcon.style.width = "";
    projectIcon.style.height = "";
    return;
  }
  const size = Math.round(projectCopy.getBoundingClientRect().height);
  projectIcon.style.width = `${size}px`;
  projectIcon.style.height = `${size}px`;
};
const syncProjectLayout = () => {
  fitProjectCopy();
  syncProjectIcon();
  fitProjectCopy();
};
syncProjectLayout();
window.addEventListener("resize", syncProjectLayout);
document.fonts?.ready.then(syncProjectLayout);

const discord = document.getElementById("discord");
const toast = document.getElementById("toast");
let resetTimer;

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {}
  const input = document.createElement("textarea");
  input.value = text;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.left = "-9999px";
  document.body.appendChild(input);
  input.select();
  const ok = document.execCommand("copy");
  input.remove();
  if (!ok) throw new Error("copy failed");
};

discord.addEventListener("click", async () => {
  const username = discord.dataset.username;
  try {
    await copyText(username);
    discord.classList.add("copied");
    discord.setAttribute("aria-label", "Copied Discord username");
    toast.classList.add("show");
  } catch {
    discord.classList.remove("copied");
  }
  clearTimeout(resetTimer);
  resetTimer = setTimeout(() => {
    discord.classList.remove("copied");
    toast.classList.remove("show");
    discord.setAttribute("aria-label", `Copy Discord username ${username}`);
  }, 2000);
});
