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
      "Unity 기반 게임 클라이언트 개발자입니다. 조작감과 타격감처럼 플레이어가 직접 느끼는 부분을 다듬는 일을 좋아하고, 기능이 늘어나도 흔들리지 않는 구조를 고민합니다. AI\u00A0도구가 팀의 규칙 안에서 일하도록 개발 환경을 직접 설계해 사용합니다.",
    avatar: "", // 예: "assets/images/avatar.png"
    strengths: [
      { title: "게임플레이 구현", desc: "캐릭터 조작, 전투, 적 AI 등 핵심 플레이 로직 설계·구현" },
      { title: "확장 가능한 구조", desc: "역할을 나눈 설계로 기능 추가와 수정이 쉬운 코드 작성" },
      { title: "AI 개발 환경 설계", desc: "Claude Code의 Skill·서브에이전트·훅으로 기획 → 테스트 → 구현 → 리뷰 흐름을 자동화하고, 규칙과 테스트로 결과 품질을 관리" },
    ],
    email: "jhanggu0625@gmail.com",
    github: "https://github.com/qlsk",
    resume: "assets/resume.pdf",
  },

  // Hero 타이핑 문구 (순서대로 반복)
  typingTexts: ["Game Client Developer", "Unity Gameplay Programmer", "Tools & Optimization"],

  // tier: "MAIN"(주력) | "SUB"(사용 가능) | "LEARNING"(학습 중)
  skills: [
    { name: "Unity", tier: "MAIN" },
    { name: "C#", tier: "MAIN" },
    { name: "Git", tier: "MAIN" },
    { name: "Claude Code 하네스", tier: "SUB" },
    { name: "Agents · Hooks", tier: "SUB" },
    { name: "Gemini 코드 리뷰 CI", tier: "SUB" },
    { name: "TDD (EditMode Test)", tier: "SUB" },
    { name: "DOTS / ECS", tier: "LEARNING" },
    { name: "Python", tier: "LEARNING" },
  ],

  projects: [
    {
      id: "rune-weaver",
      title: "Rune Weaver",
      summary: "룬을 조합해 탄환의 원소 효과를 바꾸며 싸우는 2D 탑다운 슈터. 플레이어, 탄환·룬 효과, 적 AI와 보스를 담당했습니다.",
      period: "2026.09 – 2026.10",
      team: "4인 팀 프로젝트",
      roles: [
        "플레이어 이동·대시·피격 무적·스킬(Shield, Cleanse)",
        "룬 기반 탄환 효과 7종과 원소 반응",
        "적 이동 구조와 8방향 A* 길찾기",
        "원소 속성 적 4종과 골렘 보스 패턴",
      ],
      tech: ["Unity 6", "C#", "URP", "Input System", "A*"],
      highlights: [
        "Pierce·Reverse·Return·Seek·Orbit·Fix Trap·Chain 등 룬 탄환 효과 7종을 BulletRuntime 기반으로 구현",
        "공용 내비게이션 격자와 8방향 A*로 몸 크기가 다른 적이 장애물을 우회하도록 구현",
        "체력 70% / 40% 기준 3페이즈 골렘 보스 패턴 설계·구현",
      ],
      video: "assets/videos/rune-weaver.mp4",
      poster: "assets/images/rune-weaver.jpg",
      links: { github: "https://github.com/qlsk/RuneWeaver-Portfolio", build: "" },
      detail: {
        overview:
          "탄환에 원소를 부여하고 룬으로 탄환의 궤적과 반응을 바꾸며 싸우는 2D 탑다운 슈터입니다. 4인 팀에서 플레이어 조작, 룬 탄환 효과, 적 AI와 보스 전투를 맡아 전투 파트 전반을 구현했습니다.",
        challenges: [
          {
            title: "효과가 늘수록 비대해지는 Bullet 클래스",
            problem:
              "룬 효과(Seek, Reverse, Chain 등)를 추가할수록 이동, 원소 반응, 발사 연출이 Bullet 한 클래스에 섞여 수정할 때마다 다른 효과가 깨질 위험이 커졌습니다.",
            solution:
              "이동·Seek·Reverse는 BulletMovement, 원소 반응과 Chain은 BulletHitEffects, 발사 파티클은 BulletCastEffect로 분리했습니다. 각 모듈은 종료 요청을 이벤트로 보내고, 언제 탄환을 끝낼지는 Bullet이 결정하도록 했습니다.",
            result:
              "새 룬 효과를 해당 모듈에만 추가할 수 있게 되었고, Chain에도 같은 원소 처리 로직을 재사용해 두 원소 반응을 지원했습니다.",
          },
          {
            title: "장애물에 막혀 멈추는 몬스터",
            problem:
              "몬스터가 플레이어를 향해 직선으로만 움직여 장애물에 걸리면 멈췄고, 목적지가 장애물 안쪽이면 길찾기 자체를 포기했습니다.",
            solution:
              "같은 몸 크기의 적이 공유하는 내비게이션 격자를 만들고, 대각선 모서리 통과를 막은 8방향 A*로 경로를 찾게 했습니다. 목적지가 막힌 칸이면 반경 5칸 안에서 가장 가까운 빈 칸으로 보정합니다. 이동 요청은 EnemyMotor 한 곳에서 모아 물리 업데이트에 적용하도록 정리했습니다.",
            result:
              "몸 크기별(기본·원거리·사족 보행) 격자로 적이 장애물을 자연스럽게 우회하게 되었고, 돌진·탱크 공격 같은 특수 이동도 같은 구조 위에서 처리할 수 있게 되었습니다.",
            code: {
              lang: "C#",
              content:
                "// 목적지가 막힌 칸이면 가까운 빈 칸으로 보정한 뒤 A* 탐색\nif (!grid.IsWalkable(last))\n    last = FindNearestWalkableCell(grid, last, maxRadius: 5);\n\nvar open = new SortedSet<Entry>(Comparer<Entry>.Create((a, b) =>\n{\n    int order = a.F.CompareTo(b.F);\n    return order != 0 ? order : a.Sequence.CompareTo(b.Sequence);\n}));\nopen.Add(new Entry { Cell = first, F = Heuristic(first, last), Sequence = sequence++ });",
            },
          },
          {
            title: "단조로운 보스전",
            problem: "골렘 보스가 패턴마다 긴 후딜레이를 가져 전투 템포가 끊기고 후반부 긴장감이 부족했습니다.",
            solution:
              "후딜레이를 없애고 패턴 간격을 0.5초로 통일했습니다. 체력 70%와 40%에서 페이즈를 바꿔 이동 속도, 내려찍기 범위(1.3배), 자동 암석 공격 패턴이 단계적으로 강해지도록 설계했습니다.",
            result: "페이즈마다 공략 방식이 달라지는 3단계 보스전을 완성했습니다.",
          },
        ],
        architecture: "",
        architectureImage: "",
        retrospective: "",
      },
    },
    {
      id: "pawntom",
      title: "Pawntom",
      summary: "화이트 폰 하나로 검은 체스 기물 부대를 쓸어내는 3D 핵 앤 슬래시. 게임 흐름, 웨이브, UI, 데이터 파이프라인을 담당했습니다.",
      period: "2026.11",
      team: "4인 팀 프로젝트",
      roles: [
        "게임 흐름(GameFlowManager·GameState)과 싱글톤 기반 구조",
        "25웨이브 진행·적 스폰·맵 교체",
        "HUD·타이틀·일시정지·설정·결과 화면 UI",
        "구글 스프레드시트 데이터 임포트와 아티팩트 드랍",
        "제단(도박·소환·엘리트 소환)과 상호작용 시스템",
      ],
      tech: ["Unity", "C#", "ScriptableObject", "CsvHelper", "Google Sheets"],
      highlights: [
        "ScriptableObject 웨이브 테이블과 코루틴 하나로 25웨이브 진행(준비 → 전투 → 종료) 구현",
        "MVP 구조의 HUD로 체력·경험치·웨이브·스킬 쿨타임·아티팩트 표시",
        "구글 시트 CSV를 SheetTable로 일반화해 기획 데이터를 코드 수정 없이 반영",
      ],
      video: "assets/videos/pawntom.mp4",
      poster: "assets/images/pawntom.jpg",
      links: { github: "", build: "" },
      detail: {
        overview:
          "체스 보드 위에서 화이트 폰 하나로 검은 기물 부대를 쓸어내고 25웨이브 끝의 블랙 킹을 쓰러뜨리는 3D 핵 앤 슬래시입니다. 4인 팀에서 게임 흐름과 웨이브 진행, UI 전반, 데이터 파이프라인, 제단 시스템을 맡았습니다.",
        challenges: [
          {
            title: "상태가 꼬이는 웨이브 진행",
            problem:
              "Update에서 웨이브 상태를 전환하다 보니 일시정지 후 재개하거나 씬을 재시작할 때 웨이브가 중복으로 시작되거나 시작되지 않는 버그가 생겼습니다.",
            solution:
              "웨이브 진행을 RunWaves 코루틴 하나로 재구성해 준비 → 실행 → 종료 흐름을 한곳에서 처리했습니다. 코루틴 핸들로 중복 시작을 막고, 승리·패배·타이틀 상태에 들어가면 루틴을 멈추고 상태를 초기화했습니다.",
            result:
              "적 전멸 또는 제한 시간 초과 시 다음 웨이브로 넘어가고, 마지막 웨이브에서 클리어 처리까지 하나의 흐름으로 읽히게 되었습니다. HUD는 OnWaveStateChanged 이벤트만 구독하면 됩니다.",
            code: {
              lang: "C#",
              content:
                "private IEnumerator RunWaves()\n{\n    WaveData[] waves = _waveTable.Waves;\n    for (int i = 0; i < waves.Length; i++)\n    {\n        WaveData wave = waves[i];\n        ChangeState(WaveState.Preparing);\n        yield return new WaitForSeconds(wave.PreparationTime);\n\n        ChangeState(WaveState.Running);\n        _remainingEnemies += _enemySpawner.Spawn(wave.SpawnEntries);\n\n        while (_remainingEnemies > 0)\n        {\n            _waveTimer += Time.deltaTime;\n            if (wave.TimeLimit > 0f && _waveTimer >= wave.TimeLimit) break; // 시간 초과 시 다음 웨이브\n            yield return null;\n        }\n        ChangeState(WaveState.Cleared);\n    }\n    _runRoutine = null;\n    _flow.EndRun(RunOutcome.Clear);\n}",
            },
          },
          {
            title: "일부만 로드되는 기획 데이터",
            problem:
              "구글 스프레드시트의 여러 시트를 순서대로 불러오다 한 시트가 실패하면, 일부 데이터만 들어간 채로 게임이 실행될 수 있었습니다.",
            solution:
              "각 시트를 임시 리스트에 파싱하고 모든 시트가 성공했을 때만 실제 데이터에 반영하도록 바꿨습니다. 한 시트라도 실패하거나 네트워크 오류로 콜백이 오지 않으면 로딩을 중단하고 데이터를 초기화합니다.",
            result:
              "데이터가 항상 전부 로드되었거나 전혀 로드되지 않은 상태만 갖게 되어, 기획자가 시트를 수정해도 안전하게 반영할 수 있게 되었습니다.",
          },
        ],
        architecture: "",
        architectureImage: "",
        retrospective: "",
      },
    },
  ],
};
