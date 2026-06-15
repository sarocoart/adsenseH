// src/api/mockService.js

// 목업 데이터로 딜레이를 주어 실제 API 호출처럼 보이게 합니다.
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockService = {
  // 1단계: 주제 추천
  fetchTopics: async (keyword) => {
    await delay(1000);
    return [
      { id: 1, topic: `${keyword} 초기 증상`, title: `가족도 모르게 찾아오는 ${keyword} 초기 증상 5가지` },
      { id: 2, topic: `${keyword} 예방에 좋은 음식`, title: `매일 먹으면 좋은 ${keyword} 예방 최고 음식 3가지` },
      { id: 3, topic: `${keyword} 지원금 제도`, title: `놓치기 쉬운 ${keyword} 환자 정부 지원금 혜택 총정리` }
    ];
  },

  // 2단계: AI 초안 생성
  generateDraft: async (title) => {
    await delay(1500);
    return `[서론]
안녕하세요. 오늘은 '${title}'에 대해 알아보겠습니다. 나이가 들면서 건강이나 여러 가지 문제에 신경 쓰이는 부분이 많으실 텐데요, 이 글이 여러분께 조금이나마 도움이 되었으면 합니다.

[여기에 나의 실제 경험이나 생각을 적어보세요]

[본론]
이 주제와 관련하여 꼭 알아두셔야 할 중요한 사실 3가지가 있습니다.
첫째, 꾸준한 관심과 관리가 필요합니다.
둘째, 전문가의 도움을 받는 것을 주저하지 마세요.
셋째, 정부나 기관의 지원 제도를 잘 활용하는 것이 좋습니다.

[결론]
지금까지 '${title}'에 대해 살펴보았습니다. 건강하고 활기찬 노후를 위해 오늘 배운 내용을 하나씩 실천해 보시길 바랍니다. 감사합니다.`;
  },

  // 3단계: 안전 검사
  checkSafety: async (content) => {
    await delay(1500);
    // 무조건 하나의 경고는 보여주도록 목업 설정
    const hasWarning = true;
    
    return {
      isSafe: !hasWarning,
      warningMessage: hasWarning ? "이 문장은 구글이 싫어할 수 있으니 부드럽게 고쳐볼까요? (예: '무조건 낫는다' -> '도움이 될 수 있습니다')" : null,
      relatedPosts: [
        { id: 101, title: "기억력 감퇴를 막는 하루 10분 습관" },
        { id: 102, title: "보건소에서 받을 수 있는 무료 건강검진 혜택" }
      ]
    };
  },

  // 4단계: 성과 보기
  getDashboardData: async () => {
    await delay(800);
    return {
      totalVisitors: "15,230",
      estimatedRevenue: "345,000",
      popularPosts: [
        { id: 1, title: "관절염 통증 줄이는 간단한 스트레칭 방법", views: "3,200" },
        { id: 2, title: "노령 연금 신청 자격 및 방법 총정리", views: "2,850" },
        { id: 3, title: "혈압 낮추는 식단 구성하기", views: "1,900" }
      ]
    };
  }
};
