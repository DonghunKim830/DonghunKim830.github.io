/* Sources: UCLG ASPAC final report and the final presentation
   "Big Tasks, Lasting Impact" (Dec 2026). The 55 outputs follow the
   presentation's own count. Edit this file only: both language pages read it. */

window.CATS = {
  project:   { en: "Project outputs",   ko: "프로젝트 산출물" },
  articles:  { en: "Articles",          ko: "기사" },
  press:     { en: "Press releases",    ko: "보도자료" },
  scripts:   { en: "Scripts & remarks", ko: "대본·연설문" },
  social:    { en: "Social media",      ko: "SNS 게시물" },
  design:    { en: "Designs",           ko: "디자인" },
  documents: { en: "Documents",         ko: "공식 문서" }
};

var IG = "https://www.instagram.com/p/";

window.OUTPUTS = [
  /* ---- project outputs (15) ---- */
  { c: "project", en: ["Research — ASEAN local government climate action best practices", "10 cases, 5 countries, 8 criteria"], ko: ["리서치 — 아세안 지방정부 기후행동 우수사례", "5개국 10건, 8개 평가 기준"] },
  { c: "project", en: ["Research — Policy transfer from Seoul to Jakarta", "Comparative research and draft paper"], ko: ["리서치 — 서울에서 자카르타로의 정책 이전", "비교 연구, 초안 작성"] },
  { c: "project", en: ["Research — Ciliwung River ideas: nature-based solutions", "Three ideas and a summary matrix"], ko: ["리서치 — 칠리웅강 자연기반해법 아이디어", "아이디어 3가지와 요약 매트릭스"] },
  { c: "project", en: ["Proposal — Expanding Guangzhou’s “Small and Beautiful”", "Led content development with a colleague"], ko: ["제안서 — 광저우 ‘Small and Beautiful’ 확대", "동료와 함께 내용 작성"] },
  { c: "project", en: ["Proposal — Wig Ventilation Programme, Jabodetabek", "From initial research to sustainability strategy"], ko: ["제안서 — 자카르타 수도권 가발 제작 훈련 프로그램", "기초 조사부터 지속가능성 전략까지"] },
  { c: "project", en: ["Presentation deck for the Secretary-General — Small and Beautiful", "Made independently"], ko: ["사무총장 보고용 발표자료 — Small and Beautiful", "단독 제작"] },
  { c: "project", en: ["AGMF 2026 Programme Book", "Wrote the introduction; contributed"], ko: ["AGMF 2026 프로그램북", "서문 작성, 제작 참여"] },
  { c: "project", en: ["AGMF & MGMAC 2026 Proceedings", "Structure and drafting"], ko: ["AGMF·MGMAC 2026 결과보고서", "구성·작성"] },
  { c: "project", en: ["ACV 2045 launch video", "Concept to final cut; screened in Manila"], ko: ["ACV 2045 런칭 영상", "기획·편집, 마닐라 포럼에서 상영"] },
  { c: "project", en: ["AGMF 2026 Mayor Video", "Final edit"], ko: ["AGMF 2026 시장·주지사 영상", "편집 마무리"] },
  { c: "project", en: ["Video script — AGMF profile video", "Concept and script"], ko: ["영상 대본 — AGMF 소개 영상", "기획·대본"] },
  { c: "project", en: ["Video script — Guangzhou project, Depok", "Script; supported footage gathering"], ko: ["영상 대본 — 광저우 프로젝트, 데폭", "대본 작성, 촬영 자료 수집"] },
  { c: "project", en: ["Video script — Guangzhou project, Boracay", "Script; coordinated with the consultant"], ko: ["영상 대본 — 광저우 프로젝트, 보라카이", "대본 작성, 컨설턴트와 조율"] },
  { c: "project", en: ["Report — Bogor field visit", "Led the drafting"], ko: ["보고서 — 보고르 현장방문", "작성 주도"] },
  { c: "project", en: ["Report — AGMF background and history", "Compiled and organised"], ko: ["보고서 — AGMF 배경과 연혁", "자료 수집·정리"] },

  /* ---- articles (4) ---- */
  { c: "articles", link: "https://uclg-aspac.org/uclg-aspac-at-the-59th-asean-day-navigating-our-shared-future-together/",
    en: ["UCLG ASPAC at the 59th ASEAN Day", "Drafted; revised with supervisor"], ko: ["제59회 아세안의 날과 UCLG ASPAC", "초안 작성, 슈퍼바이저와 수정"] },
  { c: "articles", link: "https://uclg-aspac.org/the-fifth-urban-mekong-corridor-dialogue-fostering-peer-learning-with-asean-cities-for-inclusive-green-development-in-riverine-cities/",
    en: ["The Fifth Urban Mekong Corridor Dialogue", "Drafted; revised on team feedback"], ko: ["제5차 메콩 도시회랑(UMCI) 대화", "초안 작성, 팀 피드백 반영"] },
  { c: "articles", en: ["Ciliwung River Civil Society Dialogue", "Drafted from my own event notes"], ko: ["칠리웅강 시민사회 대화", "현장 메모로 작성"] },
  { c: "articles", en: ["AGMF at the 18th ASCCO, ASEAN Secretariat", "Drafted from my conference notes"], ko: ["제18차 ASCCO에서의 AGMF", "회의 메모로 작성"] },

  /* ---- press releases (3) ---- */
  { c: "press", en: ["AGMF & MGMAC 2026, Manila", "Initial draft"], ko: ["AGMF·MGMAC 2026 마닐라", "초안 작성"] },
  { c: "press", en: ["ACV 2045 Validation Meeting", "Drafted"], ko: ["ACV 2045 검증 회의", "작성"] },
  { c: "press", en: ["5th UMCI Dialogue", "Initial draft"], ko: ["제5차 UMCI 대화", "초안 작성"] },

  /* ---- scripts & remarks (4) ---- */
  { c: "scripts", en: ["MC script — AGMF & MGMAC 2026", "Drafted"], ko: ["MC 대본 — AGMF·MGMAC 2026", "작성"] },
  { c: "scripts", en: ["MC script — 5th UMCI Dialogue", "Drafted"], ko: ["MC 대본 — 제5차 UMCI 대화", "작성"] },
  { c: "scripts", en: ["Bilingual MC script — Korea–Indonesia Youth Culture Exchange", "Wrote it, then hosted the event"], ko: ["한영 MC 대본 — 한-인니 청년 문화교류", "대본 작성 후 직접 사회"] },
  { c: "scripts", en: ["Remarks for the Minister and Consul General, Embassy of the Republic of Korea in Indonesia", "Drafted; revised with supervisor"], ko: ["주인도네시아 한국대사관 공사 겸 총영사 축사", "작성, 슈퍼바이저와 수정"] },

  /* ---- social media (9) ---- */
  { c: "social", link: IG + "DdT1DrYD-EB/", en: ["UCLG ASPAC — 5th UMCI Dialogue", "Poster and caption"], ko: ["UCLG ASPAC — 제5차 UMCI 대화", "포스터·캡션"] },
  { c: "social", link: IG + "Dd0E2OTHcJ4/", en: ["UCLG ASPAC — Ciliwung FGD", "Poster and caption"], ko: ["UCLG ASPAC — 칠리웅강 FGD", "포스터·캡션"] },
  { c: "social", link: IG + "DfRXuH8AojJ/", en: ["AGMF — Through the Years, Surabaya 2011 to Manila 2026", "Content and caption"], ko: ["AGMF — 연혁, 2011 수라바야부터 2026 마닐라까지", "콘텐츠·캡션"] },
  { c: "social", link: IG + "Dfl1Db7glys/", en: ["AGMF — Save the Date", "Content and caption"], ko: ["AGMF — 세이브 더 데이트", "콘텐츠·캡션"] },
  { c: "social", link: IG + "Dfry9G9GdBc/", en: ["AGMF — Discover Manila", "Content and caption"], ko: ["AGMF — 개최도시 마닐라 소개", "콘텐츠·캡션"] },
  { c: "social", link: IG + "DfrzALJgCr3/", en: ["AGMF — H-5 countdown", "Content and caption"], ko: ["AGMF — D-5 카운트다운", "콘텐츠·캡션"] },
  { c: "social", link: IG + "Df1fYBtGd47/", en: ["AGMF — Common Theme", "Content and caption"], ko: ["AGMF — 공통 주제", "콘텐츠·캡션"] },
  { c: "social", link: IG + "Df1fha9gR9i/", en: ["AGMF — H-1, one day to go", "Content and caption"], ko: ["AGMF — D-1", "콘텐츠·캡션"] },
  { c: "social", link: IG + "DfG5bUzmS2O/", en: ["Learning from Cities — Treelodge@Punggol, Singapore", "Researched and written"], ko: ["Learning from Cities — 싱가포르 트리로지@펑골", "사례 조사·작성"] },

  /* ---- designs (5) ---- */
  { c: "design", en: ["AGMF 2026 website banner", "Designed and developed"], ko: ["AGMF 2026 웹사이트 배너", "디자인·제작"] },
  { c: "design", en: ["Bumper slides, screened at AGMF 2026", "Designed and revised"], ko: ["범퍼 슬라이드, AGMF 2026 상영", "디자인·수정"] },
  { c: "design", en: ["59th ASEAN Day activity kit — 3 booth games and props", "Made them and ran the booth"], ko: ["제59회 아세안의 날 부스 키트 — 게임 3종과 소품", "제작, 부스 운영"] },
  { c: "design", en: ["Brief for the AGMF 2026 commemorative painting", "Built on my supervisor’s concept"], ko: ["AGMF 2026 기념화 작가용 브리프", "슈퍼바이저 구상을 바탕으로 작성"] },
  { c: "design", en: ["Certificate of Appreciation, AGMF 2026", "Designed from scratch"], ko: ["AGMF 2026 감사장", "직접 디자인"] },

  /* ---- documents (15) ---- */
  { c: "documents", en: ["Condolence memorial book", "Content and design, with a colleague"], ko: ["추모 기념책자", "동료와 함께 내용·디자인"] },
  { c: "documents", en: ["Invitations — 2026 Council Meeting, 13 ASEAN cities and provinces", "Drafted, with official names and titles"], ko: ["초청장 — 2026 이사회, 아세안 13개 도시·주", "공식 직함 포함 작성"] },
  { c: "documents", en: ["Invitation — Small and Beautiful", "Drafted"], ko: ["초청장 — Small and Beautiful", "작성"] },
  { c: "documents", en: ["Thank-you letters — 5th UMCI speakers", "Drafted"], ko: ["감사 서한 — 제5차 UMCI 연사", "작성"] },
  { c: "documents", en: ["Letter — AGMF 2027 host, Singapore", "Drafted"], ko: ["서한 — 2027 AGMF 개최지 싱가포르", "작성"] },
  { c: "documents", en: ["Seating plan — 5th UMCI", "Prepared"], ko: ["좌석 배치도 — 제5차 UMCI", "작성"] },
  { c: "documents", en: ["Attendance list — 5th UMCI", "With gender disaggregation"], ko: ["참석자 명단 — 제5차 UMCI", "성별 구분 포함"] },
  { c: "documents", en: ["Participant list — AGMF 2026", "Reviewed and updated"], ko: ["참가자 명단 — AGMF 2026", "검토·업데이트"] },
  { c: "documents", en: ["Attendance list — Ciliwung FGD", "With gender disaggregation"], ko: ["참석자 명단 — 칠리웅강 FGD", "성별 구분 포함"] },
  { c: "documents", en: ["Meeting notes — 5th UMCI", "Note-taking"], ko: ["회의록 — 제5차 UMCI", "기록"] },
  { c: "documents", en: ["Meeting notes — AGMF 2026 sessions", "Remote note-taking"], ko: ["회의록 — AGMF 2026 세션", "온라인 기록"] },
  { c: "documents", en: ["Meeting notes — 18th ASCCO", "Note-taking"], ko: ["회의록 — 제18차 ASCCO", "기록"] },
  { c: "documents", en: ["Meeting notes — Ciliwung FGD", "Note-taking"], ko: ["회의록 — 칠리웅강 FGD", "기록"] },
  { c: "documents", en: ["Meeting notes — JBICA", "Note-taking (Korean)"], ko: ["회의록 — JBICA", "기록 (한국어)"] },
  { c: "documents", en: ["Website narrative — Localising ACV 2045", "Drafted"], ko: ["웹사이트 소개글 — ACV 2045 현지화", "작성"] }
];

window.EVENTS = [
  { date: "2026-07-28", end: "29",
    en: ["Solution Lab on Waste Management, Depok", "Event support · Stage management · Photography"],
    ko: ["폐기물 관리 솔루션 랩, 데폭", "행사 지원 · 무대 운영 · 사진 기록"] },
  { date: "2026-08-08",
    en: ["59th ASEAN Day, ASEAN Headquarters", "AGMF booth · 3 hands-on activities, 50+ visitors · Article"],
    ko: ["제59회 아세안의 날, 아세안 본부", "AGMF 부스 · 참여 활동 3종 기획, 방문객 50명 이상 · 기사"] },
  { date: "2026-08-28",
    en: ["Korea–Indonesia Youth Culture Exchange", "Programme planning · Remarks draft · English MC · 37 survey responses, 4.81/5 satisfaction, about 97% would return · Recommendations to the Secretary-General"],
    ko: ["한-인니 청년 문화교류", "프로그램 기획 · 축사 초안 · 영어 사회 · 설문 37건 분석, 만족도 4.81/5, 재참여 의사 약 97% · 사무총장에게 개선안 제안"] },
  { date: "2026-09-16",
    en: ["ACV 2045 Validation Meeting", "Rehearsal · Documentation · Press release"],
    ko: ["ACV 2045 검증 회의", "리허설 · 기록 · 보도자료"] },
  { date: "2026-09-17",
    en: ["5th UMCI Dialogue", "Rehearsal · Setup · Notes · Press release"],
    ko: ["제5차 UMCI 대화", "리허설 · 세팅 · 회의록 · 보도자료"] },
  { date: "2026-09-29",
    en: ["Ciliwung River FGD", "Slide operation · Bumper slides · Seating · Poster"],
    ko: ["칠리웅강 FGD", "슬라이드 운영 · 범퍼 슬라이드 · 좌석 배치 · 포스터"] },
  { date: "2026-11-18", end: "19",
    en: ["AGMF 2026, Manila", "Online support from Jakarta · ACV 2045 launch video · Bumper slides · Certificate of Appreciation · MC script · Press release · Proceedings · Programme Book"],
    ko: ["AGMF 2026, 마닐라", "자카르타에서 온라인 지원 · ACV 2045 런칭 영상 · 범퍼 슬라이드 · 감사장 · MC 대본 · 보도자료 · 결과보고서 · 프로그램북"] },
  { date: "2026-12-03",
    en: ["18th ASCCO, ASEAN Secretariat", "Attendance · Note-taking · Photography · Article"],
    ko: ["제18차 ASCCO, 아세안 사무국", "참석 · 회의록 · 사진 기록 · 기사"] },
  { date: "2026-12-04",
    en: ["SMPN 1 Depok school visit", "On-site support · Classroom activities"],
    ko: ["데폭 제1중학교 방문", "현장 지원 · 교실 활동"] }
];

window.NOTES = [
  { img: "kalibaru.jpg", date: "2026-07-24", wide: true,
    en: ["Kalibaru Hub, North Jakarta", "Site visit with the team: community circular economy and mussel-shell waste reuse."],
    ko: ["칼리바루 허브, 북자카르타", "팀과 함께 간 현장방문. 주민이 꾸려가는 순환경제, 홍합 껍데기 재활용."] },
  { img: "depok-lab.jpg", date: "2026-07-29",
    en: ["Solution Lab on Waste Management, Depok", "Event support, stage management and photography."],
    ko: ["폐기물 관리 솔루션 랩, 데폭", "행사 지원, 무대 운영, 사진 기록."] },
  { img: "asean-day.jpg", date: "2026-08-08", wide: true,
    en: ["59th ASEAN Day, ASEAN HQ", "Made the AGMF booth games and props, then ran the booth."],
    ko: ["제59회 아세안의 날, 아세안 본부", "AGMF 부스 게임과 소품 제작, 부스 운영."] },
  { img: "youth-exchange.jpg", date: "2026-08-28", wide: true,
    en: ["Korea–Indonesia Youth Culture Exchange", "Wrote the bilingual MC script and hosted the event."],
    ko: ["한-인니 청년 문화교류", "한영 MC 대본 작성, 사회."] },
  { img: "acv-validation.jpg", date: "2026-09-16",
    en: ["ACV 2045 Validation Meeting", "Rehearsal, documentation and the press release."],
    ko: ["ACV 2045 검증 회의", "리허설, 기록, 보도자료."] },
  { img: "acv-platform.jpg", date: "2026-09-16",
    en: ["ACV 2045 Localization Platform", "The monitoring and evaluation platform introduced at the same meeting."],
    ko: ["ACV 2045 현지화 플랫폼", "같은 회의에서 소개된 모니터링·평가 플랫폼."] },
  { img: "umci.jpg", date: "2026-09-17",
    en: ["5th UMCI Dialogue", "Setup and notes, then the article and thank-you letters."],
    ko: ["제5차 UMCI 대화", "세팅, 회의록, 기사, 감사 서한."] },
  { img: "ciliwung-room.jpg", date: "2026-09-29",
    en: ["Ciliwung River FGD", "Seating, the attendance list and the poster; slides and bumpers on the day."],
    ko: ["칠리웅강 FGD", "좌석 배치, 참석자 명단, 포스터. 당일 슬라이드·범퍼 운영."] },
  { img: "jbnu-gyeonggi.jpg", date: "2026-10-05",
    en: ["Jakarta City Hall", "Exploring cooperation between Korean local partners and Jakarta."],
    ko: ["자카르타 시청", "한국 지방 파트너와 자카르타 주정부의 협력 논의."] },
  { img: "embassy.jpg", date: "2026-11-17",
    en: ["Embassy of the Republic of Korea", "Institutional visit, at the invitation of the Minister and Consul General."],
    ko: ["주인도네시아 대한민국 대사관", "공사 겸 총영사 초청으로 방문."] },
  { img: "bogor.jpg", date: "2026-11-26",
    en: ["Bogor site visit", "Women-led batik and community waste management. I led the report."],
    ko: ["보고르 현장방문", "여성들이 운영하는 바틱 공방과 마을 폐기물 관리. 보고서 작성."] },
  { img: "ascco.jpg", date: "2026-12-03",
    en: ["18th ASCCO, ASEAN Secretariat", "Attended with the Secretary-General; notes, photos, article."],
    ko: ["제18차 ASCCO, 아세안 사무국", "사무총장 수행. 회의록, 사진, 기사."] },
  { img: "selfie-students.jpg", date: "2026-12-04", wide: true,
    en: ["SMPN 1 Depok", "Classroom activities with the students."],
    ko: ["데폭 제1중학교", "학생들과 교실 활동."] }
];
