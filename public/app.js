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
