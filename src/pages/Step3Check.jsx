import React, { useState } from 'react';
import { gasService } from '../api/gasService';

function Step3Check({ selectedTopic, draftContent, onNext }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    if (!draftContent) {
      alert('작성된 글이 없습니다. 2단계에서 글을 먼저 작성해주세요.');
      return;
    }
    setLoading(true);
    try {
      const checkResult = await gasService.checkSafety(draftContent);
      setResult(checkResult);
    } catch (error) {
      console.error(error);
      alert('검사에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleFinalPublish = async () => {
    setLoading(true);
    try {
      const title = selectedTopic ? selectedTopic.title : "임시 제목";
      await gasService.savePost(title, draftContent);
      onNext();
    } catch (e) {
      console.error(e);
      alert('발행 중 오류가 발생했습니다.');
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">구글 정책 안전 검사</h2>
      
      {!result && (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <p style={{ marginBottom: '24px' }}>내가 쓴 글이 구글 애드센스 정책에 위반되거나 과장된 표현이 없는지 AI가 확인해드립니다.</p>
          <button className="primary" onClick={handleCheck} disabled={loading} style={{ fontSize: 'var(--font-large)', padding: '16px 32px' }}>
            {loading ? '검사 중입니다...' : '글 안전 검사 시작'}
          </button>
        </div>
      )}

      {result && (
        <>
          <div className={`check-result ${result.isSafe ? 'pass' : 'fail'}`}>
            <div className="check-icon">
              {result.isSafe ? '✅' : '🚨'}
            </div>
            <div>
              <h3 style={{ fontSize: 'var(--font-large)', marginBottom: '8px' }}>
                {result.isSafe ? '아주 훌륭합니다! 안전한 글입니다.' : '잠깐! 수정이 필요한 부분이 있습니다.'}
              </h3>
              {!result.isSafe && (
                <p style={{ fontWeight: 'bold' }}>{result.warningMessage}</p>
              )}
            </div>
          </div>

          <div className="related-posts">
            <h3 style={{ color: 'var(--color-primary)', marginBottom: '16px' }}>🔗 함께 연결하면 좋은 이전 글 추천</h3>
            {result.relatedPosts.map(post => (
              <a key={post.id} href="#" className="related-post-link" onClick={(e) => e.preventDefault()}>
                {post.title}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '32px' }}>
            <button className="accent" onClick={handleFinalPublish} disabled={loading} style={{ fontSize: 'var(--font-large)' }}>
              {loading ? '저장 중...' : '최종 발행 승인 및 성과 보기'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Step3Check;
