
/* 홈페이지 경력 및 강의 이력 추가 */

profileData.career.unshift({
  date: "2026.10 ~ 현재",
  title: "영진사이버대학교 노인돌봄 생활지도사 양성과정 교수"
});

function addLecture(groups, category, entries) {
  const group = groups.find(item => item.category === category);
  if (group) {
    entries.slice().reverse().forEach(entry => {
      if (!group.items.some(item =>
        item.organization === entry.organization &&
        item.title === entry.title
      )) {
        group.items.unshift(entry);
      }
    });
  }
}

addLecture(profileData.lectures, "인문학·역사·문학", [
  {
    organization: "성남성일고등학교",
    title: "클래스리부트_에밀 졸라 「나는 고발한다」"
  }
]);

addLecture(profileData.lectures, "AI·디지털 · 대학·학교", [
  {
    organization: "오포중학교",
    title: "찾아가는 특수학급 디지털활용 프로그램 (2회)"
  },
  {
    organization: "감일고등학교",
    title: "생성형 AI 활용 나만의 브랜드 만들기 (2회)"
  },
  {
    organization: "경기도교육청 가정형 Wee센터(고양_남)",
    title: "생성형 AI 활용 콘텐츠 제작 (4회)"
  }
]);

addLecture(profileData.lectures, "AI·디지털 · 복지·시니어", [
  {
    organization: "고양시장애인종합복지관 아람장애인자립생활센터",
    title: "기초부터 천천히! AI 디지털기초 및 활용 (5회)"
  }
]);

addLecture(profileData.supportLectures, "교육청 · 대학 · 학교", [
  {
    organization: "경기도교육청남부연수원",
    title: "숙련기 중등 교장 대상 생성형 AI 활용 연수"
  },
  {
    organization: "경기도교육청남부연수원",
    title: "성숙기 중등 교감 대상 생성형 AI 활용 연수 (2회)"
  }
]);

addLecture(profileData.supportLectures, "중앙부처 · 공공기관", [
  {
    organization: "경기도소방학교",
    title: "생성형 AI 활용 심화과정"
  }
]);

addLecture(profileData.supportLectures, "농업기관", [
  {
    organization: "경기도농업기술원",
    title: "생성형 AI를 활용한 도시농업 콘텐츠 기획 및 제작"
  }
]);

/* 현직에 영진사이버대학교 교수 경력 추가 */
if (!profileData.positions.includes("영진사이버대학교 노인돌봄 생활지도사 양성과정 교수")) {
  profileData.positions.unshift("영진사이버대학교 노인돌봄 생활지도사 양성과정 교수");
}

/* AI·디지털 전문역량에 Vrew 수료 추가 */
if (!profileData.certificates.includes("Vrew 강사아카데미 수료")) {
  const index = profileData.certificates.indexOf("Canva 디지털콘텐츠강사 2급");
  profileData.certificates.splice(index + 1, 0, "Vrew 강사아카데미 수료");
}

/* 도서관 기관명 오타 수정 */
const humanitiesGroup = profileData.lectures.find(
  group => group.category === "인문학·역사·문학"
);

if (humanitiesGroup) {
  humanitiesGroup.items.forEach(item => {
    if (item.organization === "경기 독립김포도서관") {
      item.organization = "경기도립김포도서관";
    }
  });
}

/* 2026-12-05 최신 이력서 반영 */
profileData.hero.description = "20년의 역사·독서토론 교육 경험과 생성형 AI 전문성을 바탕으로 AI와 인문학을 연결하는 융합교육을 진행합니다. 생성형 AI 업무자동화, 데이터 분석, 바이브코딩을 중심으로 웹앱부터 풀스택 앱까지 실무 결과물 완성 중심의 교육을 설계합니다.";
profileData.about += " 경기AI디지털배움터 주강사로서 Zoom을 활용한 바이브코딩 교육을 진행하며, 서비스 기획·PRD 작성·화면설계·웹앱 배포까지 단계별 제작을 지도합니다.";
profileData.positions = profileData.positions.map(x => x === "경기디지털배움터 주강사" ? "경기AI디지털배움터 주강사" : x);
profileData.positions.push("AI Workshop 전문강사");
profileData.contact.affiliation = profileData.contact.affiliation.replace("경기디지털배움터", "경기AI디지털배움터") + " · AI Workshop";
const digitalCareer = profileData.career.find(x => x.title === "경기도AI디지털배움터 주강사");
if (digitalCareer) digitalCareer.title = "경기AI디지털배움터 주강사 (바이브코딩·웹앱·풀스택 앱 개발)";
profileData.career.push({date:"2026.04 ~ 현재", title:"AI Workshop 전문강사"});
profileData.career.sort((a,b)=>b.date.localeCompare(a.date));
profileData.expertise.find(x=>x.title === "AI·디지털").items = [
 "ChatGPT·Gemini·Claude 생성형 AI 실무 활용",
 "바이브코딩 기반 웹앱 및 풀스택 앱 개발",
 "AI 서비스 기획·PRD 작성·화면설계·웹앱 배포",
 "Google Workspace 협업도구 및 Apps Script 업무자동화",
 "AI 기반 문서작성·보고서·기획서·제안서 작성",
 "AI 기반 데이터 분석 및 시각화",
 "AI 기반 이미지·영상·콘텐츠 제작",
 "AI 리터러시 및 AX 교육"
];
addLecture(profileData.lectures, "AI·디지털 · 대학·학교", [
 {organization:"경기AI디지털배움터",title:"바이브코딩 Zoom 교육 – 웹앱 제작부터 풀스택 앱 개발까지 (5회)"},
 {organization:"경기도교육청 가정형 Wee센터(고양_남)",title:"바이브코딩을 활용한 게임 제작 교육"},
 {organization:"영진사이버대학교",title:"돌봄과 AI 교육"}
]);
addLecture(profileData.lectures, "AI·디지털 · 기업·지자체", [
 {organization:"성동구립도서관",title:"생성형 AI 실무교육 – 업무자동화·데이터 정리·웹앱 제작까지"}
]);
addLecture(profileData.lectures, "AI·디지털 · 농업기관·지역사회", [
 {organization:"부산대학교",title:"화성시 스마트농업 레벨업과정 2기 – 나만의 농산물 콘텐츠 만들기"}
]);
addLecture(profileData.supportLectures, "교육청 · 대학 · 학교", [
 {organization:"경기도교육청남부연수원",title:"AI 빅데이터 기반 학교 리더십 전략과정 직무연수 3기"},
 {organization:"경기도교육청남부연수원",title:"AI 빅데이터 기반 학교 리더십 전략과정 직무연수 4기"},
 {organization:"충남대학교",title:"2025 동계 취업캠프"}
]);
function reviseLecture(groups, org, title, newOrg) {
 for (const group of groups) for (const item of group.items) if(item.organization===org) {item.title=title; if(newOrg) item.organization=newOrg;}
}
reviseLecture(profileData.lectures,"양평군 청운면","디지털역량강화 교육(나도 스마트폰 전문가!) (5회)");
reviseLecture(profileData.lectures,"금강대학교","노션으로 완성하는 스마트 포트폴리오 – 과제 관리부터 취업까지");
reviseLecture(profileData.supportLectures,"제주공공정책연수원","제주도 공무원 2026 혁신리더양성과정 AX교육 (5회)");
reviseLecture(profileData.supportLectures,"전남라이즈사업단 · 한국정밀","금형산업의 미래 · 생성형 AI 활용 전략 (2회)");
reviseLecture(profileData.supportLectures,"의왕여성새일자리센터","3일 만에 배우는 AI 업무 비법 (3회)");
reviseLecture(profileData.supportLectures,"전남라이즈사업단 · 광주여성인력개발센터","챗GPT 활용 업무효율 (2회)");
reviseLecture(profileData.supportLectures,"화성시농업기술센터","생성형 AI 마케팅 콘텐츠 제작 도구 (3회)");
reviseLecture(profileData.supportLectures,"한국식품안전보건공단","생성형 AI 실무 스킬업","한국식품안전관리인증원");
reviseLecture(profileData.supportLectures,"금도건설 별라도GD","생성형 AI로 완성하는 감성 시네마틱 연출 클래스","금도건설 빌라드GD");
reviseLecture(profileData.supportLectures,"행정안전부 지방자치인재개발원","지방의회 정책지원관 특별과정 · AI 이해 및 활용","경상남도의회 · 행정안전부 지방자치인재개발원");

/* 대학·학교 출강 이력 4건 정리 */
(() => {
 const entries = [
  {organization:"부산대학교",title:"화성시스마트농업 레벨업과정 2기_나만의 농산물 브랜드 만들기"},
  {organization:"경기AI디지털배움터",title:"바이브코딩 전문과정 Zoom 교육 5회 – 웹앱 제작부터 풀스택 앱 개발까지"},
  {organization:"경기도교육청 가정형 위센터 고양(남)",title:"바이브코딩을 활용한 게임 기획 및 제작 실습 교육 2회"},
  {organization:"성동구립도서관",title:"생성형AI실무 교육_ 업무자동화·데이터 정리·웹앱 제작"}
 ];
 for (const group of profileData.lectures) {
  group.items = group.items.filter(item => !((item.organization === "부산대학교" && item.title.includes("스마트농업")) || (item.organization === "경기AI디지털배움터" && item.title.includes("바이브코딩")) || (item.organization.includes("가정형") && item.title.includes("바이브코딩") && item.title.includes("게임")) || (item.organization === "성동구립도서관" && item.title.includes("업무자동화"))));
 }
 addLecture(profileData.lectures, "AI·디지털 · 대학·학교", entries);
})();
