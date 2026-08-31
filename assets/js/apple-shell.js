(() => {
  const script = document.currentScript;
  const root = script?.dataset.siteRoot ?? "/";
  const path = location.pathname.replace(/index\.html$/, "");
  const links = [["카메라", "camera/", "/camera/"], ["디스플레이", "monitor/", "/monitor/"], ["은하수", "milkyway/", "/milkyway/"], ["아카이브", "photo-archive/", "/photo-archive/"]];
  const mountShell = () => {
    document.body.classList.add("apple-shell");
    if (document.querySelector(".apple-shell-nav")) return;

    const nav = document.createElement("nav");
    nav.className = "apple-shell-nav";
    nav.setAttribute("aria-label", "글로벌 메뉴");
    nav.innerHTML = `<div class="apple-shell-nav__inner"><a class="apple-shell-nav__mark" href="${root}" aria-label="DH-West-Coder 홈">●</a><div class="apple-shell-nav__links">${links.map(([label, href, pathname]) => `<a href="${root}${href}"${path.startsWith(pathname) ? " aria-current=\"page\"" : ""}>${label}</a>`).join("")}</div><a href="https://github.com/DH-WEST-Coder" target="_blank" rel="noreferrer">GitHub ↗</a></div>`;
    document.body.prepend(nav);
  };

  window.addEventListener("load", () => window.setTimeout(mountShell, 0), { once: true });
})();
