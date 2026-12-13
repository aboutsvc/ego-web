/** 회사소개 콘텐츠 — EGO 콘텐츠 명세서, 웹사이트 자료 Rev2 및 명함 시안 기준 */

import ceoPortrait from "../assets/ceo-portrait.jpeg";
import { company } from "./site";

/* ──────────────────────────────────────────────
 * EGO 소개 (/about/intro)
 * ────────────────────────────────────────────── */

export const aboutIntro = {
  hero: {
    title: "제품 공급부터 현장\u00A0지원까지 연결합니다",
    sub: "EGO는 LS ELECTRIC 제품의 상담·\u2060견적·\u2060공급부터 납품 관리, 현장 요청과 제조사 연계 A/S까지 고객 접점을 담당합니다.",
    cta: { label: "EGO의 사업영역 보기", path: "/business/supply" },
  },
  why: {
    title: "필요한 제품이 정확히 공급되고, 현장의\u00A0요청이 끊기지 않도록",
    body: "산업 현장에서 제품 구매는 단순한 주문으로 끝나지 않습니다. 사용 목적과 사양, 수량, 납기와 납품 장소를 확인해야 하며, 공급 이후에도 제품 관련 문의와 장애에 대응할 접점이 필요합니다. EGO는 고객이 LS ELECTRIC 제품을 검토하고 공급받는 과정과 이후의 요청을 한 흐름으로 이어가기 위해 운영됩니다.",
    sub: "EGO는 확인되지 않은 범위를 약속하기보다, 필요한 정보를 정확히 확인하고 가능한 대응 절차를 분명하게 안내하는 것을 중요하게 생각합니다.",
  },
  structure: {
    title: "제조사의 제품과 고객의\u00A0요구를 연결합니다",
    rows: [
      { subject: "고객사", role: "필요한 제품, 사용 목적, 현장 조건, 수량과 일정을 EGO에 전달합니다." },
      { subject: "EGO", role: "요구사항을 확인하고 제품·사양 검토, 견적, 판매, 발주, 납기와 납품 관리, 현장 요청과 A/S 접수를 담당합니다." },
      { subject: "LS ELECTRIC", role: "제품을 제조·공급하고 공식 제품 정보와 필요한 기술 확인의 기준을 제공합니다." },
    ],
    desc: "EGO는 고객 요청을 제품 공급에 필요한 정보로 정리하고, 제조사 확인이 필요한 사항을 협의합니다. 주문 이후에는 납기와 출고 일정을 확인하고, 납품과 후속 요청의 진행 상황을 고객에게 안내합니다.",
  },
  meaning: {
    title: "친환경적인 에너지와 전기는 계속되어야 합니다",
    lead: "EGO라는 이름에 산업 현장을 움직이는 전기, 운영을 이어 주는 에너지, 환경을 생각하는 미래에 대한 뜻을 담았습니다.",
    cards: [
      {
        title: company.englishMeanings[0],
        body: "전기는 생산설비와 산업 현장을 움직이는 기반입니다. EGO는 사용 목적과 사양을 확인하고, 각 현장에 필요한 LS\u00A0ELECTRIC 전력 제품을 공급합니다.",
      },
      {
        title: company.englishMeanings[1],
        body: "에너지는 설비가 도입된 뒤에도 안정적으로 이어져야 합니다. EGO는 납품 이후의 제품 문의와 현장 요청에 대응하고, 필요한 경우 제조사 A/S를 연결해 고객의 운영을 지원합니다.",
      },
      {
        title: company.englishMeanings[2],
        body: "에너지가 이어지는 방식도 환경을 생각해야 합니다. EGO는 스마트 에너지가 더 많은 곳을 밝힐 수 있도록 LS\u00A0ELECTRIC과 함께 친환경 에너지의 미래를 준비해 나가겠습니다.",
      },
    ],
  },
  phases: {
    title: "상담에서 후속 지원까지",
    groups: [
      {
        label: "공급 전",
        items: [
          "사용 목적, 제품명, 모델, 요구 사양, 수량과 희망 일정 확인",
          "취급·공급 가능 여부와 제품 정보 확인",
          "필요한 경우 LS ELECTRIC과 제품 및 사양 협의",
          "견적 조건과 주문 내용 안내",
        ],
      },
      {
        label: "공급 과정",
        items: [
          "주문 내용 재확인과 제조사 발주",
          "제조사 납기 확인과 일정 안내",
          "출고, 납품 장소와 수령 조건 확인",
          "변경 또는 추가 요청 접수와 관계자 커뮤니케이션",
        ],
      },
      {
        label: "공급 후",
        items: [
          "제품 관련 문의와 현장 요청 접수",
          "장애 증상과 제품 정보 확인",
          "필요한 제조사 기술지원, 수리 또는 교체 협의 연계",
          "진행 상황 안내와 완료 후 후속 확인",
        ],
      },
    ],
  },
  values: {
    title: "고객의 확인과 조율 부담을 줄입니다",
    cards: [
      {
        title: "정확한 제품 확인",
        body: "제품명만 전달받아 바로 확정하지 않습니다. 사용 목적과 요청 사양을 함께 확인하고, 필요한 경우 제조사 확인을 거쳐 공급 가능 여부를 안내합니다.",
      },
      { title: "보이는 진행 과정", body: "견적, 발주, 납기, 출고와 납품 단계에서 확인된 진행 상황을 고객에게 안내합니다." },
      { title: "이어지는 고객 접점", body: "납품 이후의 제품 관련 문의와 장애도 EGO가 접수해 필요한 지원 절차를 연결합니다." },
      {
        title: "현장 요청의 맥락 유지",
        body: "제품 공급 과정에서 확인한 정보와 현장 요청을 바탕으로 고객사와 제조사 사이의 소통을 지원합니다.",
      },
    ],
  },
  overview: {
    title: "회사 개요",
    rows: [
      { label: "회사명", value: company.name },
      { label: "영문 의미", value: company.englishMeanings.join(" · ") },
      { label: "주요 사업", value: company.mainBusiness },
      { label: "대표이사", value: company.ceoName },
      { label: "창업", value: company.founded },
      { label: "사업장", value: company.address },
    ],
  },
  cta: {
    title: "필요한 제품과 현장 요청을 알려주시면 확인 절차를 안내드립니다.",
    primary: { label: "사업영역 자세히 보기", path: "/business/supply" },
    secondary: { label: "제품·견적 문의", path: "/support/inquiry" },
  },
};

/* ──────────────────────────────────────────────
 * 비전 및 경영철학 (/about/vision)
 * ────────────────────────────────────────────── */

export const aboutVision = {
  hero: {
    title: "고객의 기대를 뛰어넘는 혁신으로 새로운 미래를 선도합니다",
    sub: "스마트 에너지 글로벌 리더 LS Electric의 파트너로서 함께 하겠습니다",
    cta: { label: "EGO의 사업 방식 보기", path: "/business/supply" },
  },
  intro: {
    title: "품질과 안전을 최우선 가치로",
    body: "EGO는 품질과 안전을 최우선 가치로 삼아 전력 인프라의 혁신을 뒷받침합니다. 고객에게 가능한 범위를 분명히 알리고, 확인된 제품과 진행 정보를 바탕으로 공급과 후속 대응을 책임 있게 연결합니다.",
  },
  vision: {
    label: "비전",
    statement:
      "고객의 기대를 뛰어넘는 혁신으로 새로운 미래를 선도하고 스마트 에너지가 세상 모든 곳을 밝히도록 , 스마트 에너지 글로벌 리더 LS Electric의 파트너로서 함께 하겠습니다.",
    desc: "EGO는 스마트 에너지 글로벌 리더 LS ELECTRIC의 대리점으로서 필요한 제품을 정확히 확인하고, 공급 과정과 납품 이후의 요청까지 책임 있게 관리하겠습니다.",
  },
  mission: {
    label: "미션",
    statement:
      "고객 요구를 정확히 확인하고, 적합한 LS ELECTRIC 제품의 상담·견적·공급과 제품 관련 후속 지원을 책임 있게 연결합니다.",
    desc: "고객의 요청을 듣는 단계부터 제품과 사양 검토, 발주와 납기 관리, 현장 요청 및 제조사 연계 A/S까지 각 단계의 정보가 끊기지 않게 관리합니다.",
  },
  coreValues: {
    title: "핵심가치",
    cards: [
      {
        title: "정확성",
        body: "제품명, 모델, 사양, 수량, 일정과 납품 조건을 확인한 뒤 안내합니다. 불확실한 내용은 추정해 확정하지 않고 제조사 또는 관련 담당자에게 확인합니다.",
      },
      {
        title: "책임 있는 대응",
        body: "요청을 접수하는 데서 끝내지 않습니다. 담당 범위와 다음 절차를 안내하고, 확인 중인 사항과 진행 상황을 고객이 알 수 있도록 관리합니다.",
      },
      {
        title: "연결과 협업",
        body: "고객 현장의 요구와 LS ELECTRIC의 제품·기술 정보를 정확히 연결합니다. 필요한 사람이 같은 정보를 바탕으로 협의할 수 있도록 요청 내용을 정리하고 소통을 지원합니다.",
      },
      {
        title: "장기적인 신뢰",
        body: "한 번의 납품보다 반복해서 신뢰할 수 있는 관계를 중요하게 생각합니다. 지킬 수 있는 약속을 하고, 변경이나 지연이 확인되면 사실과 대응 방향을 투명하게 안내합니다.",
      },
    ],
  },
  practice: {
    title: "핵심가치를 업무에 적용하는 방법",
    rows: [
      { situation: "제품 문의", standard: "사용 목적과 요구 사양을 확인하고, 확인되지 않은 호환성이나 성능을 단정하지 않습니다." },
      { situation: "견적과 주문", standard: "모델, 수량, 조건과 유효기간을 명확히 안내하고 주문 전 내용을 다시 확인합니다." },
      { situation: "납기 관리", standard: "제조사 확인을 기준으로 일정을 안내하고, 변동이 생기면 확인된 내용을 신속히 공유합니다." },
      { situation: "현장 요청", standard: "요청 내용과 긴급도를 파악하고, EGO가 할 수 있는 대응과 추가 확인이 필요한 부분을 구분합니다." },
      { situation: "장애와 A/S", standard: "제품 정보와 증상을 먼저 확인하고, 직접 보장할 수 없는 수리·교체 결과는 제조사 확인 후 안내합니다." },
    ],
  },
  promise: {
    title: "확인된 정보를 바탕으로, 다음\u00A0단계를 분명히 안내하겠습니다",
    body: "EGO는 제품 공급과 지원 과정에서 고객이 현재 상황과 다음 절차를 알 수 있도록 노력합니다. 가능한 대응은 구체적으로 안내하고, 제조사 확인이 필요한 사항은 그 범위와 예상 절차를 분명히 설명하겠습니다.",
  },
  cta: {
    title: "EGO가 실제로 어떤 과정을 담당하는지 사업영역에서 확인해 보세요.",
    primary: { label: "사업영역 확인하기", path: "/business/supply" },
    secondary: { label: "제품·견적 문의하기", path: "/support/inquiry" },
  },
};

/* ──────────────────────────────────────────────
 * 경영진 소개 (/about/executives)
 * ────────────────────────────────────────────── */

export const aboutExecutives = {
  hero: {
    title: "현장을 이해하고, 공급의\u00A0책임을 이어가는 경영진",
    sub: "EGO의 경영진은 고객 요청을 정확히 듣고 제품 공급과 후속 대응의 각 단계를 책임 있게 관리하는 회사를 만들어갑니다.",
    cta: { label: "EGO 소개 보기", path: "/about/intro" },
  },
  ceoMessage: {
    title: "품질과 안전을 최우선 가치로 삼겠습니다",
    greeting: `안녕하십니까. ㈜이지오 대표이사 ${company.ceoName}입니다.`,
    paragraphs: [
      "LS ELECTRIC은 지난 50년간 전력 인프라에서 축적해 온 기술력과 경험을 바탕으로 전력 인프라 수요 대전환 시대를 준비하고 있습니다.",
      "LS ELECTRIC이 국내외 전력산업 대표기업으로 쌓아 온 경쟁력을 바탕으로, ㈜이지오도 파트너사로서 함께 준비하고 대응해 드리겠습니다.",
      "전력 인프라 혁신을 주도하는 글로벌 에너지 솔루션 기업의 가치를 품질과 안전을 최우선으로 삼아 전해 드리겠습니다.",
      "감사합니다.",
    ],
    signature: `㈜이지오 대표이사 ${company.ceoName}`,
    photo: { src: ceoPortrait, width: 660, height: 877, alt: `${company.ceoName} 대표이사` },
  },
  intro: {
    title: "확인된 사실과 책임\u00A0있는\u00A0대응을 경영의 기준으로 삼습니다",
    body: "EGO의 경영진은 고객에게 필요한 제품과 지원 범위를 정확히 안내하고, 견적·발주·납품·후속 요청의 진행을 꾸준히 관리하는 것을 중요하게 생각합니다. 인물별 소개는 확인된 직책과 업무 경험을 중심으로 제공합니다.",
  },
  people: [
    {
      position: "대표이사",
      name: company.ceoName,
      education: "동성고, 아주대 기계공학과",
      career: [
        { period: "현재", description: "㈜이지오 대표이사" },
        { period: company.founded, description: "㈜이지오 창업" },
        { period: "2021년 3월", description: "LS ELECTRIC㈜ 전력시스템 퇴사" },
        { period: "2020년", description: "LS ELECTRIC㈜" },
        { period: "2005년", description: "LS산전㈜" },
        { period: "1995년", description: "LG산전㈜" },
        { period: "1994년", description: "금성산전 전력시스템 PLANT 사업부 입사" },
      ],
    },
    {
      position: "이사",
      name: "김성민",
      education: "명성여고, 아주대 국문과, 인천대 국어교육학 석사",
      career: [
        { period: "현재", description: "㈜이지오 이사" },
        { period: "2022년 5월", description: "㈜이지오 입사" },
      ],
    },
  ],
  jointMessage: {
    title: "고객에게 드리는 경영진의 약속",
    body: "EGO의 경영진은 확인되지 않은 내용을 먼저 약속하지 않겠습니다. 고객의 요구를 정확히 듣고, 제품 공급과 현장 지원에서 EGO가 담당할 수 있는 범위를 분명히 안내하겠습니다. 제조사 확인이 필요한 사항은 협의 과정을 투명하게 공유하고, 고객이 다음 단계를 알 수 있도록 책임 있게 소통하겠습니다.",
  },
  cta: {
    title: "EGO의 사업 구조와 실제 담당 업무를 회사소개와 사업영역에서 확인해 보세요.",
    primary: { label: "EGO 소개 보기", path: "/about/intro" },
    secondary: { label: "제품·견적 문의", path: "/support/inquiry" },
  },
};

/* ──────────────────────────────────────────────
 * 사업장 소개 (/about/workplace)
 * ────────────────────────────────────────────── */

// 지도는 층과 호수를 제외한 건물 위치를 안내합니다.
const workplaceQuery = encodeURIComponent("경기도 안양시 동안구 평촌대로 239 신안메트로칸");

export const aboutWorkplace = {
  title: "EGO 사업장 안내",
  visitNote: "방문 상담, 제품 수령 또는 납품은 담당자와 일정을 미리 확인해 주세요.",
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${workplaceQuery}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${workplaceQuery}&output=embed&hl=ko`,
};
