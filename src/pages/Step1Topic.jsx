import React, { useState } from 'react';
import { mockService } from '../api/mockService';

function Step1Topic({ onTopicSelect }) {
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(false);
  const [topics, setTopics] = useState([]);

  const handleSearch = async () => {
    if (!keyword.trim()) {
      alert('핵심 단어를 입력해주세요.');
      return;
    }
    setLoading(true);
    try {
      const results = await mockService.fetchTopics(keyword);
      setTopics(results);
    } catch (error) {
      console.error(error);
      alert('주제를 불러오는 데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">어떤 주제로 글을 쓸까요?</h2>
      <p style={{ marginBottom: '16px' }}>관심 있는 핵심 단어를 입력하고 추천 주제를 찾아보세요. (예: 치매 예방, 관절염)</p>
      
      <div style={{ display: 'flex', gap: '12px' }}>
        <input 
          type="text" 
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="핵심 단어 입력..."
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button className="primary" onClick={handleSearch} disabled={loading} style={{ whiteSpace: 'nowrap' }}>
          {loading ? '찾는 중...' : '추천 주제 찾기'}
        </button>
      </div>

      {topics.length > 0 && (
        <div className="topic-cards">
          <h3 style={{ marginTop: '16px', color: 'var(--color-primary)' }}>마음에 드는 주제를 하나 선택하세요:</h3>
          {topics.map(topic => (
            <div key={topic.id} className="topic-card" onClick={() => onTopicSelect(topic)}>
              <div className="topic-info">
                <h3>{topic.title}</h3>
                <p>주제: {topic.topic}</p>
              </div>
              <button className="accent">이 주제로 글쓰기 시작</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Step1Topic;
