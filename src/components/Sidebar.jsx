import React from 'react'

const Sidebar = ({ styles, activeStyle, onStyleChange, books, onReset, theme, onToggleTheme, onAdd, onRecommend }) => {
    const getCount = (style) => {
        if (style === 'all') return books.filter(b => b).length
        return books.filter(b => b && b.style === style).length
    }

    return (
        <aside className="sidebar">
            <div className="sidebar-top">
                <h2>風格分類</h2>
                <div className="nav-tabs">
                    <button
                        onClick={onReset}
                        className="nav-tab"
                        style={{
                            marginBottom: '1rem',
                            background: 'var(--primary)',
                            color: 'white',
                            border: 'none',
                            width: '100%',
                            textAlign: 'center',
                            fontWeight: '600'
                        }}
                    >
                        🔄 點我同步最新分類
                    </button>
                    <div
                        className={`nav-tab ${activeStyle === 'all' ? 'active' : ''}`}
                        onClick={() => onStyleChange('all')}
                    >
                        <span className="label">全部書籍</span>
                        <span className="count">{getCount('all')}</span>
                    </div>
                    {styles.map(s => (
                        <div
                            key={s}
                            className={`nav-tab ${activeStyle === s ? 'active' : ''}`}
                            onClick={() => onStyleChange(s)}
                        >
                            <span>{s}</span>
                            <span className="count">{getCount(s)}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="sidebar-footer">
                <button
                    onClick={onToggleTheme}
                    className="theme-toggle"
                >
                    {theme === 'light' ? '🌙 深色模式' : '☀️ 亮色模式'}
                </button>

                <button
                    onClick={onAdd}
                    className="theme-toggle"
                    style={{ background: '#4CAF50', color: 'white', marginTop: '0.5rem' }}
                >
                    ➕ 新增書籍
                </button>

                <div className="mascot-row" style={{ marginTop: '1rem' }}>
                    <img
                        src="./assets/blue.png"
                        alt="Blue mascot"
                        className="sidebar-partner"
                        onClick={onRecommend}
                        style={{ cursor: 'pointer' }}
                        title="點我推薦好書！"
                    />
                    <img
                        src="./assets/orange.png"
                        alt="Orange mascot"
                        className="sidebar-partner"
                        onClick={onRecommend}
                        style={{ cursor: 'pointer' }}
                        title="點我推薦好書！"
                    />
                </div>
                <div className="sidebar-footer-text">
                    我的IG: <a href="https://www.instagram.com/galingalinga/" target="_blank" rel="noopener noreferrer">galingalinga</a>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
