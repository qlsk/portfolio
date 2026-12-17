/* =========================================================
 * 포트폴리오 콘텐츠 데이터
 * - 이 파일만 수정하면 메인/상세 페이지 내용이 모두 바뀝니다.
 * - 영상/이미지는 assets/ 폴더에 넣고 경로를 적어주세요.
 * - 값이 비어 있으면("") 자리표시(placeholder)가 표시됩니다.
 * ========================================================= */
const PORTFOLIO = {
  profile: {
    name: "장준혁",
    nameEn: "Junhyeok Jang",
    class: "Game Client Developer",
    tagline: "플레이어가 손끝으로 느끼는 재미를 코드로 만듭니다.",
    intro:
      "Unity 기반 게임 클라이언트 개발자입니다. 전투·조작감 같은 플레이 경험을 다듬는 일과, 팀이 빠르게 반복 개발할 수 있는 구조를 만드는 일을 좋아합니다.",
    avatar: "", // 예: "assets/images/avatar.png"
    strengths: [
      { title: "게임플레이 구현", desc: "전투, 스킬, 캐릭터 컨트롤러 등 핵심 플레이 로직 설계·구현" },
      { title: "최적화", desc: "프로파일링 기반으로 프레임 드랍과 메모리 문제를 찾아 해결" },
      { title: "협업 툴링", desc: "기획자가 직접 수치를 조정할 수 있는 에디터 툴 제작" },
    ],
    email: "your.email@example.com",
    github: "https://github.com/your-id",
    resume: "assets/resume.pdf",
  },

  // Hero 타이핑 문구 (순서대로 반복)
  typingTexts: ["Game Client Developer", "Unity Gameplay Programmer", "Tools & Optimization"],

  // tier: "MAIN"(주력) | "SUB"(사용 가능) | "LEARNING"(학습 중)
  skills: [
    { name: "Unity", tier: "MAIN" },
    { name: "C#", tier: "MAIN" },
    { name: "Git", tier: "MAIN" },
    { name: "C++", tier: "SUB" },
    { name: "Unreal Engine", tier: "SUB" },
    { name: "HLSL / Shader Graph", tier: "SUB" },
    { name: "Photon / Netcode", tier: "SUB" },
    { name: "DOTS / ECS", tier: "LEARNING" },
    { name: "Python", tier: "LEARNING" },
  ],

  projects: [
    {
      id: "project-alpha",
      title: "Project Alpha",
      summary: "3인칭 액션 로그라이크. 콤보 기반 전투 시스템과 스킬 트리를 담당했습니다.",
      period: "2025.03 – 2025.08",
      team: "4인 (클라이언트 2, 기획 1, 아트 1)",
      roles: ["전투 시스템 설계·구현", "스킬 데이터 파이프라인", "보스 AI"],
      tech: ["Unity", "C#", "ScriptableObject", "Animator"],
      highlights: [
        "입력 버퍼링 도입으로 콤보 입력 성공률 개선",
        "ScriptableObject 기반 스킬 데이터화로 기획 수정 반영 시간 단축",
        "오브젝트 풀링으로 전투 중 GC 스파이크 제거",
      ],
      video: "", // 예: "assets/videos/alpha.webm"
      poster: "", // 예: "assets/images/alpha-poster.jpg"
      links: { github: "", build: "" },
      detail: {
        overview:
          "프로젝트 개요를 적어주세요. 어떤 게임인지, 목표가 무엇이었는지, 본인이 어떤 위치에서 기여했는지 2~3문장으로 정리합니다.",
        challenges: [
          {
            title: "콤보 입력이 씹히는 문제",
            problem: "애니메이션 전환 타이밍에 입력이 들어오면 무시되어 조작감이 나빴습니다.",
            solution: "일정 시간 동안 입력을 저장하는 입력 버퍼를 만들고, 전환 가능 시점에 소비하도록 변경했습니다.",
            result: "플레이 테스트에서 '조작이 답답하다'는 피드백이 사라졌습니다.",
            code: {
              lang: "C#",
              content:
                "public bool TryConsume(InputType type)\n{\n    if (_buffer.Count == 0) return false;\n    var cmd = _buffer.Peek();\n    if (Time.time - cmd.time > bufferWindow) { _buffer.Dequeue(); return false; }\n    if (cmd.type != type) return false;\n    _buffer.Dequeue();\n    return true;\n}",
            },
          },
          {
            title: "전투 중 프레임 드랍",
            problem: "이펙트와 투사체가 많아지면 GC가 발생해 순간적으로 프레임이 떨어졌습니다.",
            solution: "Profiler로 원인을 찾고 투사체·이펙트를 오브젝트 풀로 전환했습니다.",
            result: "전투 구간 GC Alloc을 프레임당 0B 수준으로 줄였습니다.",
          },
        ],
        architecture: "시스템 구조를 설명하는 글을 적고, 필요하면 아래 이미지 경로에 다이어그램을 넣어주세요.",
        architectureImage: "", // 예: "assets/images/alpha-architecture.png"
        retrospective: "배운 점, 아쉬운 점, 다시 한다면 다르게 할 점을 적어주세요.",
      },
    },
    {
      id: "project-beta",
      title: "Project Beta",
      summary: "2D 협동 퍼즐 플랫포머. 네트워크 동기화와 레벨 에디터를 담당했습니다.",
      period: "2024.09 – 2024.12",
      team: "3인 (클라이언트 2, 기획 1)",
      roles: ["멀티플레이 동기화", "레벨 에디터 툴"],
      tech: ["Unity", "C#", "Photon"],
      highlights: ["2인 온라인 협동 플레이 구현", "기획자용 레벨 에디터 제작"],
      video: "",
      poster: "",
      links: { github: "", build: "" },
      detail: {
        overview: "프로젝트 개요를 적어주세요.",
        challenges: [
          {
            title: "도전 과제 제목",
            problem: "어떤 문제가 있었나요?",
            solution: "어떻게 해결했나요?",
            result: "결과는 어땠나요? (가능하면 수치로)",
          },
        ],
        architecture: "",
        architectureImage: "",
        retrospective: "",
      },
    },
    {
      id: "project-gamma",
      title: "Project Gamma",
      summary: "모바일 방치형 RPG. UI 시스템과 세이브/로드를 담당했습니다.",
      period: "2024.03 – 2024.06",
      team: "개인 프로젝트",
      roles: ["전체 클라이언트 개발"],
      tech: ["Unity", "C#", "UGUI", "JSON"],
      highlights: ["UI 스택 관리 시스템 설계", "오프라인 보상 계산 로직 구현"],
      video: "",
      poster: "",
      links: { github: "", build: "" },
      detail: {
        overview: "프로젝트 개요를 적어주세요.",
        challenges: [],
        architecture: "",
        architectureImage: "",
        retrospective: "",
      },
    },
  ],
};
