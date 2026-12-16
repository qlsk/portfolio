/* 프로젝트 상세 페이지: project.html?id=프로젝트id */
(() => {
  const { profile, projects } = PORTFOLIO;
  const root = document.getElementById("main");
  const id = new URLSearchParams(location.search).get("id");
  const idx = projects.findIndex((p) => p.id === id);

  bindProfile();
  setupNavToggle();

  if (idx < 0) {
    document.title = `프로젝트를 찾을 수 없습니다 | ${profile.name}`;
    root.innerHTML = `<section class="container detail-empty">
      <p class="hud">STAGE NOT FOUND</p>
      <h1>프로젝트를 찾을 수 없습니다</h1>
      <a class="btn btn-primary" href="index.html#projects">◀ 프로젝트 목록으로</a>
    </section>`;
    setupExpBar();
    return;
  }

  const p = projects[idx];
  const d = p.detail || {};
  const prev = projects[idx - 1];
  const next = projects[idx + 1];
  document.title = `${p.title} | ${profile.name}`;

  const block = (title, body) =>
    body ? `<section class="detail-block"><h2 class="detail-h2">${title}</h2>${body}</section>` : "";

  const challengeHTML = (c, i) => `<article class="challenge">
      <p class="hud challenge-num">QUEST ${pad2(i + 1)}</p>
      <h3>${esc(c.title)}</h3>
      <dl class="challenge-steps">
        <div><dt>문제</dt><dd>${esc(c.problem)}</dd></div>
        <div><dt>해결</dt><dd>${esc(c.solution)}</dd></div>
        <div><dt>결과</dt><dd>${esc(c.result)}</dd></div>
      </dl>
      ${c.code ? `<figure class="code-block">
        <figcaption class="hud">${esc(c.code.lang || "CODE")}</figcaption>
        <pre><code>${esc(c.code.content)}</code></pre>
      </figure>` : ""}
    </article>`;

  const extLinks = [
    p.links?.github && `<a class="btn btn-ghost" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`,
    p.links?.build && `<a class="btn btn-ghost" href="${esc(p.links.build)}" target="_blank" rel="noopener noreferrer">빌드 다운로드 ↗</a>`,
  ].filter(Boolean).join("");

  root.innerHTML = `
    <div class="container detail-inner">
      <a class="back-link hud" href="index.html#${esc(p.id)}">◀ BACK</a>

      <header class="detail-hero">
        <p class="project-stage hud">STAGE ${pad2(idx + 1)}</p>
        <h1 class="detail-title">${esc(p.title)}</h1>
        <p class="detail-summary">${esc(p.summary)}</p>
        ${extLinks ? `<div class="project-actions">${extLinks}</div>` : ""}
      </header>

      <div class="project-media detail-media">${mediaHTML(p)}</div>

      <dl class="detail-meta">
        <div><dt>기간</dt><dd>${esc(p.period)}</dd></div>
        <div><dt>팀 구성</dt><dd>${esc(p.team)}</dd></div>
        <div><dt>담당 역할</dt><dd>${p.roles.map(esc).join(", ")}</dd></div>
        <div><dt>기술</dt><dd><ul class="chip-list">${p.tech.map((t) => `<li class="chip chip-sm">${esc(t)}</li>`).join("")}</ul></dd></div>
      </dl>

      ${block("개요", d.overview && `<p>${esc(d.overview)}</p>`)}
      ${block("핵심 성과", `<ul class="project-highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>`)}
      ${block("기술적 도전", d.challenges?.length && d.challenges.map(challengeHTML).join(""))}
      ${block("구조", (d.architecture || d.architectureImage) &&
        `${d.architecture ? `<p>${esc(d.architecture)}</p>` : ""}
         ${d.architectureImage ? `<img class="detail-img" src="${esc(d.architectureImage)}" alt="${esc(p.title)} 구조 다이어그램" loading="lazy">` : ""}`)}
      ${block("회고", d.retrospective && `<p>${esc(d.retrospective)}</p>`)}

      <nav class="stage-nav" aria-label="다른 프로젝트">
        ${prev ? `<a class="stage-link" href="project.html?id=${encodeURIComponent(prev.id)}"><span class="hud">◀ PREV STAGE</span><strong>${esc(prev.title)}</strong></a>` : "<span></span>"}
        ${next ? `<a class="stage-link stage-next" href="project.html?id=${encodeURIComponent(next.id)}"><span class="hud">NEXT STAGE ▶</span><strong>${esc(next.title)}</strong></a>` : "<span></span>"}
      </nav>
    </div>`;

  setupExpBar();
  setupVideoAutoplay(root);
  Achievements.unlock("deepdive");
})();
