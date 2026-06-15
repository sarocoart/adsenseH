import React, { useState, useEffect } from 'react';
import { mockService } from '../api/mockService';

function Step2Draft({ selectedTopic, draftContent, setDraftContent, onNext }) {
  const [loading, setLoading] = useState(false);

  // If no topic selected, show warning
  if (!selectedTopic) {
    return (
      <div className="card">
        <h2 className="card-title">주제를 먼저 선택해주세요</h2>
        <p>1단계로 돌아가서 글 주제를 골라주세요.</p>
      </div>
    );
  }

  const handleGenerateDraft = async () => {
    setLoading(true);
    try {
      const generated = await mockService.generateDraft(selectedTopic.title);
      setDraftContent(generated);
    } catch (error) {
      console.error(error);
      alert('초안을 생성하는 데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">AI 비서와 함께 글 쓰기</h2>
      <div style={{ backgroundColor: '#F0F4F8', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
        <h3 style={{ color: 'var(--color-primary)', marginBottom: '8px' }}>선택한 제목:</h3>
        <p style={{ fontSize: 'var(--font-large)', fontWeight: 'bold' }}>{selectedTopic.title}</p>
      </div>

      {!draftContent ? (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <button className="primary" onClick={handleGenerateDraft} disabled={loading} style={{ fontSize: 'var(--font-large)', padding: '16px 32px' }}>
            {loading ? 'AI가 초안을 쓰고 있습니다...' : 'AI에게 초안 작성 부탁하기'}
          </button>
        </div>
      ) : (
        <>
          <div className="guide-box">
            👇 [여기에 나의 실제 경험이나 생각을 적어보세요] 부분을 나의 이야기로 채워주세요! 👇
          </div>
          <textarea 
            className="editor"
            value={draftContent}
            onChange={(e) => setDraftContent(e.target.value)}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
            <button className="accent" onClick={onNext} style={{ fontSize: 'var(--font-large)' }}>
              글 작성 완료, 검사하러 가기
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Step2Draft;
