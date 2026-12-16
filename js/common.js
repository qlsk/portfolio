/* 메인/상세 페이지 공용 기능 */
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const pad2 = (n) => String(n).padStart(2, "0");

/* ---------- 프로필 바인딩: data-profile="키" 요소에 텍스트 채우기 ---------- */
function bindProfile() {
  const p = PORTFOLIO.profile;
  document.querySelectorAll("[data-profile]").forEach((el) => {
    const key = el.dataset.profile;
    if (p[key] != null) el.textContent = p[key];
  });
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}

/* ---------- 프로젝트 미디어 (영상 > 포스터 > 자리표시) ---------- */
function mediaHTML(p) {
  if (p.video) {
    return `<video class="project-video" src="${esc(p.video)}" ${p.poster ? `poster="${esc(p.poster)}"` : ""}
      muted loop playsinline preload="none" aria-label="${esc(p.title)} 플레이 영상"></video>`;
  }
  if (p.poster) {
    return `<img src="${esc(p.poster)}" alt="${esc(p.title)} 스크린샷" loading="lazy">`;
  }
  return `<div class="media-placeholder">
      <span class="hud">▶ GAMEPLAY VIDEO</span>
      <small>assets/videos/ 에 영상을 넣고 data.js에 경로를 적어주세요</small>
    </div>`;
}

/* ---------- 화면에 보이면 영상 자동 재생, 벗어나면 정지 ---------- */
function setupVideoAutoplay(root = document) {
  const videos = root.querySelectorAll("video.project-video");
  if (!videos.length) return;
  if (REDUCED_MOTION) {
    videos.forEach((v) => {
      v.controls = true;
      v.preload = "metadata";
    });
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) v.play().catch(() => (v.controls = true));
        else v.pause();
      }),
    { threshold: 0.5 }
  );
  videos.forEach((v) => io.observe(v));
}

/* ---------- 스크롤 진행도 EXP 바 ---------- */
function setupExpBar({ onComplete } = {}) {
  const fill = document.querySelector(".exp-fill");
  if (!fill) return;
  let ticking = false;
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? Math.min(h.scrollTop / max, 1) : 1;
    fill.style.transform = `scaleX(${p})`;
    if (onComplete && max > 0 && p >= 0.99) onComplete();
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", update);
  update();
}

/* ---------- 모바일 메뉴 토글 ---------- */
function setupNavToggle() {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!btn || !nav) return;
  const set = (open) => {
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    nav.classList.toggle("is-open", open);
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => e.target.closest("a") && set(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && set(false));
}

/* ---------- 업적 시스템 (브라우저에 저장, 한 번만 표시) ---------- */
const Achievements = (() => {
  const KEY = "portfolio-achievements";
  const DEFS = {
    explorer: { title: "탐험가", desc: "프로젝트를 절반 이상 둘러봤습니다" },
    deepdive: { title: "딥 다이브", desc: "처음으로 프로젝트 상세 페이지를 열었습니다" },
    contact: { title: "파티 초대", desc: "연락처(이메일·GitHub·이력서)를 확인했습니다" },
    completionist: { title: "완주", desc: "포트폴리오를 끝까지 둘러봤습니다" },
  };

  let unlocked;
  try {
    unlocked = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
  } catch {
    unlocked = new Set();
  }
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify([...unlocked]));
    } catch {}
  };

  function toast(def) {
    let stack = document.getElementById("toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "toast-stack";
      stack.className = "toast-stack";
      stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    const el = document.createElement("div");
    el.className = "toast";
    // 에디터 Console 로그 한 줄 형태
    const time = new Date().toTimeString().slice(0, 8);
    el.innerHTML = `
      <div class="console-head" aria-hidden="true"><span>▤ Console</span><span>1 log</span></div>
      <p class="console-line">
        <span class="log-icon" aria-hidden="true">ⓘ</span>
        <span><span class="log-time">[${time}]</span> Achievement Unlocked: <strong>${esc(def.title)}</strong>
        <small>${esc(def.desc)}</small></span>
      </p>`;
    stack.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-in")));
    setTimeout(() => {
      el.classList.remove("is-in");
      setTimeout(() => el.remove(), 500);
    }, 4200);
  }

  function unlock(id) {
    if (!DEFS[id] || unlocked.has(id)) return;
    unlocked.add(id);
    save();
    toast(DEFS[id]);
  }

  // 테스트용: 브라우저 콘솔에서 Achievements.reset() 실행
  function reset() {
    unlocked.clear();
    save();
  }

  return { unlock, reset };
})();
