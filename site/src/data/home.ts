/** 홈페이지 콘텐츠 — EGO 콘텐츠 명세서 §6 및 클라이언트 수정 사항 반영 */

import { company } from "./site";

export const hero = {
  title: company.slogan,
  body: "EGO는 LS ELECTRIC 대리점입니다. 사용 목적과 사양에 맞춰 제품 상담과 견적을 진행하고, 납품 이후에는 제품 문의와 제조사 연계 A/S를 지원합니다.",
  englishMeanings: company.englishMeanings,
  primaryCta: { label: "제품·견적 문의", path: "/support/inquiry" },
  secondaryCta: { label: "A/S 접수", path: "/support/as" },
  companyLinks: [
    { label: "EGO의 뜻과 역할 알아보기", path: "/about/intro" },
    { label: "사업장 오시는 길", path: "/about/workplace" },
  ],
};

// 히어로 하단 밴드 — 확정된 회사 사실만 표기
export const heroFacts = [
  { label: "브랜드", value: company.name },
  { label: "EGO의 뜻", value: company.meaning },
  { label: "주요 사업", value: company.mainBusiness },
  { label: "주요 고객", value: "GS칼텍스" },
];

export const relation = {
  title: "제품 공급 전후의 고객\u00A0접점을 연결합니다",
  lead: "LS ELECTRIC은 제품을 제조하고, EGO는 대리점으로서 고객사의 구매와 운영에 필요한 공급과 지원을 연결합니다.",
  steps: [
    {
      no: "1",
      title: "LS ELECTRIC",
      role: "제조사",
      desc: "제품을 제조·공급하고 공식 사양과 기술자료를 제공합니다.",
    },
    {
      no: "2",
      title: "EGO",
      role: "LS ELECTRIC 대리점",
      desc: "고객 요구를 확인하고 견적, 발주와 납품을 관리합니다. 납품 이후에는 필요한 제조사 지원을 연결합니다.",
    },
    {
      no: "3",
      title: "고객사",
      role: "제품 도입 및 운영",
      desc: "사용 목적과 현장 조건, 수량과 일정을 전달하고 제품을 도입합니다. 진행 상황과 후속 지원은 EGO에서 안내받습니다.",
    },
  ],
};

export const duties = {
  title: "제품 도입에 필요한 확인과 조율을 맡습니다",
  body: "제품을 검토할 때는 사용 목적, 사양, 수량과 희망 일정을 함께 확인합니다. 주문 후에는 납품 일정과 수령 조건을 조율하고, 변경 사항이 있으면 고객과 제조사에 전달합니다.",
  items: [
    "고객 요구사항과 사용 조건 확인",
    "제품 및 사양 검토와 제조사 협의",
    "견적 제시와 주문 내용 확인",
    "발주, 납기 확인, 출고와 납품 관리",
    "현장 요청, 변경 및 추가 문의 접수",
    "제품 장애 접수와 제조사 연계 A/S 지원",
  ],
};

export const businessCards = {
  title: "EGO의 사업영역",
  lead: "EGO의 업무는 제품 공급, 납품 및 현장 대응, 기술지원과 A/S의 세 영역으로 이어집니다.",
  cards: [
    {
      no: "01",
      title: "필요한 제품과 사양을 확인합니다",
      area: "LS ELECTRIC 제품 공급",
      body: "사용 조건을 바탕으로 LS ELECTRIC 제품의 사양과 공급 가능 여부를 확인하고 견적과 발주를 진행합니다.",
      link: { label: "제품 공급 업무 보기", path: "/business/supply" },
    },
    {
      no: "02",
      title: "납품 전후의 요청을 이어서 관리합니다",
      area: "납품 및 현장 대응",
      body: "납기, 출고, 납품 장소와 수령 조건을 확인합니다. 공급 과정의 변경 사항과 현장 추가 요청을 고객사와 제조사 사이에서 조율합니다.",
      link: { label: "현장 대응 업무 보기", path: "/business/delivery" },
    },
    {
      no: "03",
      title: "제품 관련 문제의 접점을 맡습니다",
      area: "기술지원 및 A/S",
      body: "제품 정보와 장애 증상을 확인합니다. 기술지원이나 수리·교체 검토가 필요하면 제조사와의 협의를 연결하고 진행 상황을 안내합니다.",
      link: { label: "기술지원 절차 보기", path: "/business/service" },
    },
  ],
};

export const dealerRole = {
  title: "LS ELECTRIC 제품을 고객\u00A0요구에 맞춰 공급합니다",
  body: "품질과 안전을 우선하며, LS ELECTRIC의 공식 제품 정보에 따라 고객의 사용 조건에 맞는 사양을 확인합니다. 제조사 확인이 필요한 사항은 확인 범위와 다음 절차를 고객에게 안내합니다.",
  caution: "구체적인 취급 제품과 공급 가능 여부는 모델, 사양, 수량과 희망 일정을 확인한 뒤 안내드립니다.",
  cta: { label: "취급 제품 문의하기", path: "/support/inquiry" },
  visionLink: { label: "비전 및 경영철학 보기", path: "/about/vision" },
};

export const customers = {
  title: "주요 고객 현장에서 쌓아\u00A0온 공급과 대응 경험",
  body: "EGO는 GS칼텍스 현장에 공급되는 LS ELECTRIC 시스템 및 전기 제품 관련 업무를 담당해 온 경험이 있습니다. 고객 요청 접수와 견적 대응, 발주와 납기 관리, 제품 납품, 현장 요청, 장애 및 A/S 지원, 제조사와 고객 현장 사이의 커뮤니케이션을 수행합니다.",
  scopeNote:
    "프로젝트명, 사업장명과 세부 공급 내역은 고객사와의 계약 및 보안 기준에 따라 공개 가능한 범위에서 안내합니다.",
  customerLabel: "주요 고객: GS칼텍스",
  cta: { label: "주요 수행 경험 보기", path: "/customers" },
};

export const quickInquiry = {
  title: "어떤 도움이 필요하신가요?",
  cards: [
    {
      title: "제품 구매와 견적이 필요하신가요?",
      body: "제품명과 필요한 사양, 수량, 사용 현장과 희망 일정 등 견적에 필요한 항목을 확인할 수 있습니다.",
      cta: { label: "제품·견적 문의", path: "/support/inquiry" },
    },
    {
      title: "사용 중인 제품에 문제가 있나요?",
      body: "제품명, 모델명, 시리얼번호, 장애 증상과 발생 시점 등 A/S 안내에 필요한 정보를 확인할 수 있습니다.",
      cta: { label: "A/S 접수", path: "/support/as" },
    },
    {
      title: "카탈로그나 기술자료를 찾고 있나요?",
      body: "제품별 카탈로그, 매뉴얼, 사양서를 찾을 때 필요한 제품 정보와 자료 확인 방법을 안내합니다.",
      cta: { label: "기술자료 안내 보기", path: "/support/resources" },
    },
  ],
};

export const bottomCta = {
  title: "제품·견적 문의와 A/S 양식 안내",
  primary: { label: "제품·견적 문의 양식", path: "/support/inquiry" },
  secondary: { label: "A/S 접수 양식", path: "/support/as" },
  contactNote: "현재 온라인 양식은 데모이며 입력한 내용은 전송되지 않습니다.",
};
