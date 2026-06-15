import React, { useState, useEffect } from 'react';

function SettingsModal({ onClose }) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    const savedUrl = localStorage.getItem('GAS_URL') || '';
    setUrl(savedUrl);
  }, []);

  const handleSave = () => {
    localStorage.setItem('GAS_URL', url);
    alert('저장되었습니다.');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content card">
        <h2 className="card-title">환경설정</h2>
        <p style={{ marginBottom: '16px' }}>구글 앱스 스크립트 웹앱 URL을 입력해주세요.</p>
        <input 
          type="text" 
          value={url} 
          onChange={(e) => setUrl(e.target.value)} 
          placeholder="https://script.google.com/macros/s/.../exec"
          style={{ marginBottom: '24px' }}
        />
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button className="secondary" onClick={onClose}>취소</button>
          <button className="primary" onClick={handleSave}>저장하기</button>
        </div>
      </div>
    </div>
  );
}

export default SettingsModal;
