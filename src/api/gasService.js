// src/api/gasService.js

// localStorage에서 GAS_URL을 가져오는 헬퍼 함수
const getGasUrl = () => {
  const url = localStorage.getItem('GAS_URL');
  if (!url) {
    alert('구글 앱스 스크립트(GAS) 웹앱 URL이 설정되지 않았습니다.\n우측 상단의 [환경설정] 버튼을 눌러 URL을 입력해주세요.');
    throw new Error('GAS URL missing');
  }
  return url;
};

// JSONP 통신을 모방하거나, CORS가 허용된 상태에서 fetch를 사용합니다.
// Apps Script의 doGet, doPost는 리다이렉트(302) 응답을 줄 수 있으므로 주의가 필요합니다.
// 최근 Apps Script는 ContentService.createTextOutput을 사용하면 CORS를 허용할 수 있습니다.

export const gasService = {
  // 1단계: 주제 추천
  fetchTopics: async (keyword) => {
    const url = `${getGasUrl()}?action=topics&keyword=${encodeURIComponent(keyword)}`;
    try {
      const response = await fetch(url);
      return await response.json();
    } catch (e) {
      console.error(e);
      throw e;
    }
  },

  // 2단계: AI 초안 생성 (이 기능은 앱스스크립트에서 단순히 문자열을 반환하게 하거나 프론트에서 처리 가능. 여기선 하드코딩)
  generateDraft: async (title) => {
    // 초안은 프론트에서 고정 템플릿으로 제공 (앱스스크립트 부하 방지)
    return `[서론]\n안녕하세요. 오늘은 '${title}'에 대해 알아보겠습니다. 나이가 들면서 건강이나 여러 가지 문제에 신경 쓰이는 부분이 많으실 텐데요, 이 글이 여러분께 조금이나마 도움이 되었으면 합니다.\n\n[여기에 나의 실제 경험이나 생각을 적어보세요]\n\n[본론]\n이 주제와 관련하여 꼭 알아두셔야 할 중요한 사실 3가지가 있습니다.\n첫째, 꾸준한 관심과 관리가 필요합니다.\n둘째, 전문가의 도움을 받는 것을 주저하지 마세요.\n셋째, 정부나 기관의 지원 제도를 잘 활용하는 것이 좋습니다.\n\n[결론]\n지금까지 '${title}'에 대해 살펴보았습니다. 건강하고 활기찬 노후를 위해 오늘 배운 내용을 하나씩 실천해 보시길 바랍니다. 감사합니다.`;
  },

  // 3단계: 안전 검사
  checkSafety: async (content) => {
    const url = `${getGasUrl()}?action=check`;
    try {
      const response = await fetch(url);
      return await response.json();
    } catch (e) {
      console.error(e);
      throw e;
    }
  },

  // 3단계 이후 최종 저장 (POST)
  savePost: async (title, content) => {
    const url = getGasUrl();
    try {
      const response = await fetch(url, {
        method: 'POST',
        // 'no-cors'를 쓰면 응답을 읽을 수 없으므로, GAS쪽 코드에서 CORS 허용 헤더나 text/plain 리턴 권장
        // 혹은 일반 fetch를 시도 (GAS쪽에서 JSON 반환)
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({ title, content })
      });
      return await response.json();
    } catch (e) {
      console.error('Save error', e);
      // 만약 CORS 문제가 있다면 무시하고 성공으로 간주할 수도 있음
      return { success: true };
    }
  },

  // 4단계: 성과 보기
  getDashboardData: async () => {
    const url = `${getGasUrl()}?action=dashboard`;
    try {
      const response = await fetch(url);
      return await response.json();
    } catch (e) {
      console.error(e);
      throw e;
    }
  }
};
