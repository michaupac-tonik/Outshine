// review switch between the mockups (not part of the design); ?clean hides it for stills
const here = location.pathname.split("/").pop() || "index.html";
if (new URLSearchParams(location.search).has("clean")) document.documentElement.classList.add("clean");
const nav = document.createElement("nav");
nav.className = "switch"; nav.setAttribute("aria-label", "Mockups");
for (const [f, t] of [["index.html", "All"], ["baseline.html", "v1.46"], ["a.html", "A"], ["b.html", "B"], ["c.html", "C"]]) {
  const a = document.createElement("a"); a.href = f; a.textContent = t;
  if (f === here) a.setAttribute("aria-current", "page");
  nav.appendChild(a);
}
document.body.appendChild(nav);
