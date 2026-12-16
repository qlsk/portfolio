/* 메인 페이지 */
(() => {
  const { profile, skills, projects } = PORTFOLIO;

  /* ---------- Hero 프로필 (아바타 + 강점) ---------- */
  function renderAbout() {
    const avatar = document.getElementById("profile-avatar");
    avatar.innerHTML = profile.avatar
      ? `<img src="${esc(profile.avatar)}" alt="${esc(profile.name)} 프로필 사진">`
      : `<span class="avatar-fallback hud" aria-hidden="true">${esc(profile.name.slice(0, 1))}</span>`;

    document.getElementById("profile-strengths").innerHTML = profile.strengths
      .map(
        (s) => `<li class="stat">
          <span class="stat-icon" aria-hidden="true">◆</span>
          <div><strong>${esc(s.title)}</strong><p>${esc(s.desc)}</p></div>
        </li>`
      )
      .join("");
  }

  /* ---------- Skills ---------- */
  const TIERS = [
    { key: "MAIN", label: "주력", desc: "실무 수준으로 자신 있게 사용" },
    { key: "SUB", label: "사용 가능", desc: "프로젝트에서 사용해 본 경험" },
    { key: "LEARNING", label: "학습 중", desc: "현재 공부하고 있는 기술" },
  ];

  function renderSkills() {
    document.getElementById("skill-tiers").innerHTML = TIERS.map((t) => {
      const items = skills.filter((s) => s.tier === t.key);
      if (!items.length) return "";
      return `<div class="skill-row tier-${t.key.toLowerCase()}">
        <p class="tier-badge hud" title="${t.label} - ${t.desc}">${t.key}<span class="sr-only"> (${t.label})</span></p>
        <ul class="chip-list">${items.map((s) => `<li class="chip chip-sm">${esc(s.name)}</li>`).join("")}</ul>
      </div>`;
    }).join("");
  }

  /* ---------- Projects + 목차 ---------- */
  function projectHTML(p, i) {
    const extLinks = [
      p.links?.github && `<a class="btn btn-ghost" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`,
      p.links?.build && `<a class="btn btn-ghost" href="${esc(p.links.build)}" target="_blank" rel="noopener noreferrer">빌드 다운로드 ↗</a>`,
    ]
      .filter(Boolean)
      .join("");

    return `<article class="project" id="${esc(p.id)}" aria-labelledby="${esc(p.id)}-title">
      <div class="project-media">${mediaHTML(p)}</div>
      <div class="project-body">
        <div class="project-main">
          <p class="project-stage hud">STAGE ${pad2(i + 1)}</p>
          <h3 class="project-title" id="${esc(p.id)}-title">${esc(p.title)}</h3>
          <p class="project-summary">${esc(p.summary)}</p>
          <h4 class="label">핵심 성과</h4>
          <ul class="project-highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
          <div class="project-actions">
            <a class="btn btn-primary" href="project.html?id=${encodeURIComponent(p.id)}">자세히 보기 →</a>
            ${extLinks}
          </div>
        </div>
        <dl class="project-meta">
          <div><dt>기간</dt><dd>${esc(p.period)}</dd></div>
          <div><dt>팀 구성</dt><dd>${esc(p.team)}</dd></div>
          <div><dt>담당 역할</dt><dd><ul>${p.roles.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></dd></div>
          <div><dt>기술</dt><dd><ul class="chip-list">${p.tech.map((t) => `<li class="chip chip-sm">${esc(t)}</li>`).join("")}</ul></dd></div>
        </dl>
      </div>
    </article>`;
  }

  function renderProjects() {
    document.getElementById("project-list").innerHTML = projects.map(projectHTML).join("");
    document.getElementById("toc-list").innerHTML = projects
      .map(
        (p, i) => `<li><a href="#${esc(p.id)}" data-toc="${esc(p.id)}">
          <span class="toc-num hud">${pad2(i + 1)}</span><span class="toc-name">${esc(p.title)}</span>
        </a></li>`
      )
      .join("");
  }

  /* ---------- 현재 위치 추적 (헤더 메뉴 / 프로젝트 목차 / 업적) ---------- */
  const CENTER_BAND = { rootMargin: "-45% 0px -50% 0px" };

  function setupScrollSpy() {
    const navLinks = document.querySelectorAll("[data-nav]");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => {
          const active = a.dataset.nav === e.target.id;
          a.classList.toggle("is-active", active);
          if (active) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, CENTER_BAND);
    ["top", "projects"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  function setupProjectToc() {
    const toc = document.getElementById("project-toc");
    const tocLinks = document.querySelectorAll("[data-toc]");
    const seen = new Set();
    const half = Math.ceil(projects.length / 2);

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id;
        tocLinks.forEach((a) => {
          const active = a.dataset.toc === id;
          a.classList.toggle("is-active", active);
          if (active) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
        seen.add(id);
        if (seen.size >= half) Achievements.unlock("explorer");
      });
    }, CENTER_BAND);
    document.querySelectorAll(".project").forEach((el) => io.observe(el));

    const toggle = toc.querySelector(".toc-toggle");
    const setPanel = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toc.classList.toggle("is-open", open);
    };

    // 모바일: 프로젝트 구간에서만 목차 버튼 표시
    const section = document.getElementById("projects");
    new IntersectionObserver(([e]) => {
      toc.classList.toggle("is-visible", e.isIntersecting);
      if (!e.isIntersecting) setPanel(false);
    }).observe(section);

    toggle.addEventListener("click", () => setPanel(toggle.getAttribute("aria-expanded") !== "true"));
    toc.addEventListener("click", (e) => e.target.closest("[data-toc]") && setPanel(false));
  }

  /* ---------- Hero: 타이핑 ---------- */
  function setupTyping() {
    const el = document.querySelector(".typing");
    const texts = PORTFOLIO.typingTexts || [profile.class];
    if (!el || !texts.length) return;
    if (REDUCED_MOTION) {
      el.textContent = texts[0];
      return;
    }
    let ti = 0, ci = 0, deleting = false;
    const tick = () => {
      const t = texts[ti];
      ci += deleting ? -1 : 1;
      el.textContent = t.slice(0, ci);
      let delay = deleting ? 40 : 90;
      if (!deleting && ci === t.length) {
        if (texts.length === 1) return;
        deleting = true;
        delay = 1800;
      } else if (deleting && ci === 0) {
        deleting = false;
        ti = (ti + 1) % texts.length;
        delay = 400;
      }
      setTimeout(tick, delay);
    };
    tick();
  }

  /* ---------- Hero 연락처 버튼 (이메일 복사 / GitHub / 이력서) ---------- */
  function setupContact() {
    const github = document.getElementById("link-github");
    const resume = document.getElementById("link-resume");
    github.href = profile.github;
    resume.href = profile.resume;
    // 연락처 버튼 중 하나라도 누르면 '파티 초대' 업적
    [github, resume].forEach((a) => a.addEventListener("click", () => Achievements.unlock("contact")));

    const btn = document.getElementById("copy-email");
    const label = document.getElementById("copy-label");
    const status = document.getElementById("copy-status");
    let timer;
    btn.addEventListener("click", async () => {
      Achievements.unlock("contact");
      let ok = false;
      try {
        await navigator.clipboard.writeText(profile.email);
        ok = true;
      } catch {
        const ta = Object.assign(document.createElement("textarea"), { value: profile.email });
        ta.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand("copy"); } catch {}
        ta.remove();
      }
      // 실패 시엔 주소를 그대로 보여줘서 직접 볼 수 있게 둠
      if (ok) label.textContent = "복사됨! ✓";
      status.textContent = ok ? "이메일 주소가 복사되었습니다" : `복사에 실패했습니다. 주소: ${profile.email}`;
      btn.classList.toggle("is-copied", ok);
      clearTimeout(timer);
      timer = setTimeout(() => {
        label.textContent = profile.email;
        status.textContent = "";
        btn.classList.remove("is-copied");
      }, 2000);
    });
  }

  /* ---------- 실행 ---------- */
  bindProfile();
  renderAbout();
  renderSkills();
  renderProjects();
  setupNavToggle();
  setupExpBar({ onComplete: () => Achievements.unlock("completionist") });
  setupScrollSpy();
  setupProjectToc();
  setupVideoAutoplay();
  setupTyping();
  setupContact();

  // 렌더 후 해시 위치로 다시 이동 (예: project.html에서 index.html#projects로 돌아올 때)
  // (scrollIntoView는 iframe에 넣었을 때 바깥 페이지까지 스크롤하므로 자기 창만 스크롤)
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: "instant" });
  }
})();
