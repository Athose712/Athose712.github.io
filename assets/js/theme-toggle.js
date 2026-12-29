const root = document.documentElement;
const toggle = document.querySelector("#theme-toggle button");
toggle.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
toggle.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  root.dataset.theme = dark ? "dark" : "light";
  toggle.setAttribute("aria-pressed", String(dark));
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});
