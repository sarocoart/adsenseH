import React from 'react';

function Header({ isLargeFont, setIsLargeFont, onOpenSettings }) {
  return (
    <header className="header">
      <h1>블로그 글쓰기 도우미</h1>
      <div className="header-controls">
        <div className="font-toggle">
          <button 
            className={!isLargeFont ? 'active' : ''} 
            onClick={() => setIsLargeFont(false)}
          >
            보통으로
          </button>
          <button 
            className={isLargeFont ? 'active' : ''} 
            onClick={() => setIsLargeFont(true)}
          >
            글자 크게
          </button>
        </div>
        <button className="secondary" onClick={onOpenSettings}>환경설정</button>
      </div>
    </header>
  );
}

export default Header;
