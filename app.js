const benchmarks = {
  "결혼이민자": {
    sampleSize: 700,
    averages: {
      Q6_1: 2.49, Q6_5: 2.53, Q6_6: 2.16, Q6_7: 2.19,
      Q7_1: 3.09, Q7_2: 3.08, Q7_4: 3.11, Q7_5: 2.97,
      Q8_6: 3.03, Q8_7: 3.21, Q8_8: 3.1, Q8_9: 2.98,
      Q9_3: 2.6, Q9_5: 2.49, Q9_7: 2.67, Q9_8: 2.53,
      Q14B_2: 2.8, Q14B_3: 2.68, Q14B_4: 2.04,
      Q4C_1: 2.51, Q4C_2: 2.66
    }
  },
  "장애인": {
    sampleSize: 2200,
    averages: {
      Q6_1: 2.15, Q6_5: 2.18, Q6_6: 1.92, Q6_7: 2.03,
      Q7_1: 2.85, Q7_2: 2.68, Q7_4: 2.82, Q7_5: 2.6,
      Q8_6: 2.56, Q8_7: 2.89, Q8_8: 2.6, Q8_9: 2.62,
      Q9_3: 2.06, Q9_5: 1.93, Q9_7: 2.11, Q9_8: 1.94,
      Q14B_2: 2.54, Q14B_3: 2.57, Q14B_4: 1.97,
      Q4C_1: 2.47, Q4C_2: 2.66
    }
  },
  "북한이탈주민": {
    sampleSize: 700,
    averages: {
      Q6_1: 2.5, Q6_5: 2.55, Q6_6: 2.17, Q6_7: 2.44,
      Q7_1: 3, Q7_2: 2.89, Q7_4: 3.09, Q7_5: 2.94,
      Q8_6: 3.05, Q8_7: 3.22, Q8_8: 2.96, Q8_9: 3,
      Q9_3: 2.62, Q9_5: 2.49, Q9_7: 2.74, Q9_8: 2.54,
      Q14B_2: 3.09, Q14B_3: 3.01, Q14B_4: 2.6,
      Q4C_1: 2.69, Q4C_2: 2.85
    }
  },
  "저소득층": {
    sampleSize: 2200,
    averages: {
      Q6_1: 2.28, Q6_5: 2.43, Q6_6: 2.14, Q6_7: 2.19,
      Q7_1: 2.9, Q7_2: 2.88, Q7_4: 2.96, Q7_5: 2.74,
      Q8_6: 2.69, Q8_7: 3.02, Q8_8: 2.76, Q8_9: 2.76,
      Q9_3: 2.3, Q9_5: 2.18, Q9_7: 2.32, Q9_8: 2.16,
      Q14B_2: 2.58, Q14B_3: 2.59, Q14B_4: 1.93,
      Q4C_1: 2.64, Q4C_2: 2.75
    }
  },
  "농어민": {
    sampleSize: 2200,
    averages: {
      Q6_1: 1.85, Q6_5: 1.91, Q6_6: 1.72, Q6_7: 1.78,
      Q7_1: 2.62, Q7_2: 2.54, Q7_4: 2.61, Q7_5: 2.37,
      Q8_6: 2.3, Q8_7: 2.74, Q8_8: 2.4, Q8_9: 2.37,
      Q9_3: 1.94, Q9_5: 1.83, Q9_7: 2.03, Q9_8: 1.86,
      Q14B_2: 2.38, Q14B_3: 2.48, Q14B_4: 1.88,
      Q4C_1: 2.21, Q4C_2: 2.39
    }
  },
  "고령층": {
    sampleSize: 2300,
    averages: {
      Q6_1: 1.83, Q6_5: 1.95, Q6_6: 1.66, Q6_7: 1.78,
      Q7_1: 2.5, Q7_2: 2.47, Q7_4: 2.58, Q7_5: 2.32,
      Q8_6: 2.33, Q8_7: 2.72, Q8_8: 2.49, Q8_9: 2.46,
      Q9_3: 1.93, Q9_5: 1.84, Q9_7: 2.04, Q9_8: 1.88,
      Q14B_2: 2.3, Q14B_3: 2.49, Q14B_4: 1.82,
      Q4C_1: 2.37, Q4C_2: 2.52
    }
  },
  "일반국민": {
    sampleSize: 7000,
    averages: {
      Q6_1: 2.66, Q6_5: 2.82, Q6_6: 2.44, Q6_7: 2.6,
      Q7_1: 3.07, Q7_2: 3.11, Q7_4: 3.15, Q7_5: 3.01,
      Q8_6: 3.06, Q8_7: 3.23, Q8_8: 3.13, Q8_9: 3.06,
      Q9_3: 2.7, Q9_5: 2.6, Q9_7: 2.73, Q9_8: 2.56,
      Q14B_2: 2.89, Q14B_3: 2.87, Q14B_4: 2.17,
      Q4C_1: 2.39, Q4C_2: 2.62
    }
  }
};

const domains = [
  {
    id: "pc",
    title: "PC 기본 역량",
    description: "설치, 파일 전송, 보안 점검, 문서 작성",
    vars: ["Q6_1", "Q6_5", "Q6_6", "Q6_7"],
    action: "PC에서 프로그램 설치, 파일 보내기, 악성코드 검사, 문서 작성을 한 번씩 실습하세요."
  },
  {
    id: "mobile",
    title: "모바일 조작 역량",
    description: "설정, 와이파이, 파일 공유, 앱 관리",
    vars: ["Q7_1", "Q7_2", "Q7_4", "Q7_5"],
    action: "스마트폰 설정, 와이파이 연결, 사진 전송, 앱 설치/삭제를 순서대로 연습하세요."
  },
  {
    id: "life",
    title: "생활 서비스 활용",
    description: "간편결제, 지도, 키오스크, 본인인증",
    vars: ["Q8_6", "Q8_7", "Q8_8", "Q8_9"],
    action: "지도 길찾기, 키오스크 주문, 휴대폰 인증, 간편결제 결제를 작은 금액으로 연습하세요."
  },
  {
    id: "safety",
    title: "보안·정보판별",
    description: "보안 설정, 공개범위, 신뢰 정보, 가짜뉴스 확인",
    vars: ["Q9_3", "Q9_5", "Q9_7", "Q9_8"],
    action: "휴대폰 잠금/2단계 인증을 켜고, 의심 정보는 다른 출처 두 곳에서 확인하는 습관을 만드세요."
  },
  {
    id: "public",
    title: "생활·공공 서비스",
    description: "금융거래, 전자상거래, 공공서비스",
    vars: ["Q14B_2", "Q14B_3", "Q14B_4"],
    action: "은행 앱 조회, 온라인 장보기, 정부24 민원 검색처럼 실패해도 되는 과제부터 시작하세요."
  },
  {
    id: "cost",
    title: "이용 부담 관리",
    description: "인터넷·모바일 요금 부담",
    vars: ["Q4C_1", "Q4C_2"],
    reverse: true,
    action: "요금제, 결합상품, 공공요금 감면 대상 여부를 확인해 통신비 부담부터 줄이세요."
  }
];

const questions = [
  ["Q6_1", "PC 프로그램을 설치·삭제·업데이트할 수 있다.", "PC 기본 역량"],
  ["Q6_6", "PC나 스마트기기의 악성코드를 검사하고 조치할 수 있다.", "보안·정보판별"],
  ["Q7_2", "스마트폰에서 와이파이를 직접 설정할 수 있다.", "모바일 조작 역량"],
  ["Q7_5", "앱을 설치, 삭제, 업데이트할 수 있다.", "모바일 조작 역량"],
  ["Q8_6", "온라인 간편결제로 물건을 구매할 수 있다.", "생활 서비스 활용"],
  ["Q8_8", "키오스크를 이용할 수 있다.", "생활 서비스 활용"],
  ["Q8_9", "휴대폰 인증이나 인증서를 이용할 수 있다.", "생활 서비스 활용"],
  ["Q9_5", "개인정보 공개 범위를 파악하고 설정할 수 있다.", "보안·정보판별"],
  ["Q9_8", "가짜뉴스를 가려내기 위해 추가 정보를 검색할 수 있다.", "보안·정보판별"],
  ["Q14B_4", "모바일로 공공서비스를 이용할 수 있다.", "생활·공공 서비스"],
  ["Q4C_2", "모바일 통신요금이 부담된다.", "이용 부담 관리", true]
];

const scaleLabels = ["전혀 아님", "낮은 편", "되는 편", "매우 잘함"];
const reverseScaleLabels = ["부담 없음", "낮은 편", "부담됨", "매우 부담"];

const questionRoot = document.querySelector("#questions");
const groupSelect = document.querySelector("#groupSelect");
const overallScore = document.querySelector("#overallScore");
const overallBar = document.querySelector("#overallBar");
const resultBadge = document.querySelector("#resultBadge");
const domainResults = document.querySelector("#domainResults");
const recommendations = document.querySelector("#recommendations");

function toScore(value, reverse = false) {
  const numeric = Number(value);
  const normalized = reverse ? 5 - numeric : numeric;
  return ((normalized - 1) / 3) * 100;
}

function average(values) {
  const valid = values.filter((value) => Number.isFinite(value));
  return valid.length ? valid.reduce((sum, value) => sum + value, 0) / valid.length : 0;
}

function buildForm() {
  Object.keys(benchmarks).forEach((group) => {
    const option = document.createElement("option");
    option.value = group;
    option.textContent = `${group} (${benchmarks[group].sampleSize.toLocaleString("ko-KR")}명)`;
    if (group === "고령층") option.selected = true;
    groupSelect.append(option);
  });

  questions.forEach(([id, title, description, reverse]) => {
    const article = document.createElement("article");
    article.className = "question";
    const labels = reverse ? reverseScaleLabels : scaleLabels;
    article.innerHTML = `
      <div>
        <h3>${title}</h3>
        <p>${description}</p>
      </div>
      <div class="scale" role="radiogroup" aria-label="${title}">
        ${[1, 2, 3, 4].map((value) => `
          <span>
            <input type="radio" id="${id}-${value}" name="${id}" value="${value}" ${value === 2 ? "checked" : ""}>
            <label for="${id}-${value}">${labels[value - 1]}</label>
          </span>
        `).join("")}
      </div>
    `;
    questionRoot.append(article);
  });
}

function collectAnswers() {
  const data = new FormData(document.querySelector("#assessment"));
  return Object.fromEntries(questions.map(([id]) => [id, Number(data.get(id) || 0)]));
}

function domainScore(domain, answers, group) {
  const own = average(domain.vars.map((id) => {
    if (!answers[id]) return null;
    return toScore(answers[id], domain.reverse);
  }));
  const benchmark = average(domain.vars.map((id) => {
    const raw = benchmarks[group].averages[id];
    if (!raw) return null;
    return toScore(raw, domain.reverse);
  }));
  return { own, benchmark };
}

function render() {
  const answers = collectAnswers();
  const group = groupSelect.value;
  const rows = domains.map((domain) => ({
    ...domain,
    ...domainScore(domain, answers, group)
  }));
  const total = Math.round(average(rows.map((row) => row.own)));

  overallScore.textContent = `${total}점`;
  overallBar.style.width = `${total}%`;
  resultBadge.textContent = total >= 75 ? "안정권" : total >= 55 ? "보완 필요" : "우선 지원";

  domainResults.innerHTML = rows.map((row) => `
    <article class="domain">
      <div class="domain-head">
        <span>${row.title}</span>
        <small>${Math.round(row.own)}점 / ${group} ${Math.round(row.benchmark)}점</small>
      </div>
      <div class="mini-bars">
        <div class="mini-bar">
          <span>나</span>
          <div class="track"><span style="width:${row.own}%"></span></div>
          <span>${Math.round(row.own)}</span>
        </div>
        <div class="mini-bar benchmark">
          <span>${group}</span>
          <div class="track"><span style="width:${row.benchmark}%"></span></div>
          <span>${Math.round(row.benchmark)}</span>
        </div>
      </div>
    </article>
  `).join("");

  const weakest = [...rows].sort((a, b) => a.own - b.own).slice(0, 3);
  recommendations.innerHTML = weakest.map((row) => `<li><strong>${row.title}</strong>: ${row.action}</li>`).join("");
}

buildForm();
document.querySelector("#assessment").addEventListener("change", render);
render();
