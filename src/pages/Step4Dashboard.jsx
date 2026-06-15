import React, { useState, useEffect } from 'react';
import { mockService } from '../api/mockService';

function Step4Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dashboardData = await mockService.getDashboardData();
        setData(dashboardData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading || !data) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
        <h2 className="card-title">데이터를 불러오는 중입니다...</h2>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">내 블로그 성과와 통장 잔고</h2>
      
      <div className="scoreboard">
        <div className="score-card">
          <div className="score-title">이번 달 총 방문자 수</div>
          <div className="score-value">{data.totalVisitors} 명</div>
        </div>
        <div className="score-card" style={{ backgroundColor: 'var(--color-accent)' }}>
          <div className="score-title">예상 통장 잔고</div>
          <div className="score-value">{data.estimatedRevenue} 원</div>
        </div>
      </div>

      <h3 style={{ color: 'var(--color-primary)', marginBottom: '16px', fontSize: 'var(--font-large)' }}>
        🏆 가장 효도하는 글 (인기 글)
      </h3>
      <ul className="popular-posts">
        {data.popularPosts.map(post => (
          <li key={post.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>{post.title}</span>
              <span style={{ color: '#64748B', fontWeight: 'bold' }}>조회수 {post.views}회</span>
            </div>
          </li>
        ))}
      </ul>
      
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <button className="secondary" style={{ fontSize: 'var(--font-large)', padding: '16px 32px' }} onClick={() => window.location.reload()}>
          처음부터 다시 쓰기
        </button>
      </div>
    </div>
  );
}

export default Step4Dashboard;
