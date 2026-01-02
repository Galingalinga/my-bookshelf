import React, { useState } from 'react'
import { X, Star } from 'lucide-react'

const BookModal = ({ book, onClose, onSave, onDelete, isNew }) => {
    const [editedBook, setEditedBook] = useState(book)

    const handleChange = (field, value) => {
        setEditedBook(prev => ({ ...prev, [field]: value }))
    }

    const handleSave = () => {
        onSave(editedBook)
    }

    const handleDelete = () => {
        if (onDelete) {
            onDelete(editedBook.id)
        }
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>

                <h2>{isNew ? '新增書籍' : '書籍詳情'}</h2>

                <div className="form-group">
                    <label>書名</label>
                    <input
                        type="text"
                        value={editedBook.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                    />
                </div>

                <div className="form-grid">
                    <div className="form-group">
                        <label>作者</label>
                        <input
                            type="text"
                            value={editedBook.author}
                            onChange={(e) => handleChange('author', e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>風格分類</label>
                        <select
                            value={editedBook.style}
                            onChange={(e) => handleChange('style', e.target.value)}
                        >
                            <option value="劇本">劇本</option>
                            <option value="文學">文學</option>
                            <option value="小說">小說</option>
                            <option value="邏輯學">邏輯學</option>
                            <option value="心靈探索">心靈探索</option>
                            <option value="哲學">哲學</option>
                            <option value="養生">養生</option>
                            <option value="自我成長">自我成長</option>
                            <option value="職涯學習">職涯學習</option>
                        </select>
                    </div>
                </div>

                <div className="form-grid">
                    <div className="form-group">
                        <label>出版社</label>
                        <input
                            type="text"
                            value={editedBook.publisher}
                            onChange={(e) => handleChange('publisher', e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>閱讀狀態</label>
                        <select
                            className="form-control"
                            value={editedBook.status}
                            onChange={(e) => handleChange('status', e.target.value)}
                        >
                            <option value="unread">未讀</option>
                            <option value="reading">閱讀中</option>
                            <option value="finished">已讀</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label>評分</label>
                    <div className="rating-stars">
                        {[1, 2, 3, 4, 5].map(star => (
                            <Star
                                key={star}
                                className={`star ${star <= editedBook.rating ? 'active' : ''}`}
                                fill={star <= editedBook.rating ? '#FFD700' : 'none'}
                                onClick={() => handleChange('rating', star)}
                                style={{ cursor: 'pointer' }}
                            />
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <label>閱讀筆記 (300字以內)</label>
                    <textarea
                        className="form-control"
                        maxLength={300}
                        value={editedBook.notes}
                        onChange={(e) => handleChange('notes', e.target.value)}
                        placeholder="分享您的閱讀心得..."
                        style={{ minHeight: '100px', resize: 'vertical' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    {!isNew && (
                        <button
                            className="save-btn"
                            onClick={handleDelete}
                            style={{ background: '#f44336', flex: 1 }}
                        >
                            刪除書籍
                        </button>
                    )}
                    <button
                        className="save-btn"
                        onClick={handleSave}
                        style={{ flex: 2 }}
                    >
                        {isNew ? '新增書籍' : '儲存變更'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BookModal
