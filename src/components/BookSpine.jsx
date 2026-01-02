import React from 'react'

const BookSpine = ({ book, onClick }) => {
    // Category-based colors (HSL for consistent saturation/lightness)
    const categoryColors = {
        '劇本': '280',    // Purple
        '文學': '200',    // Blue
        '小說': '340',    // Pinkish/Red
        '邏輯學': '220',  // Dark Blue
        '心靈探索': '150',// Teal
        '哲學': '40',     // Amber/Orange
        '養生': '120',    // Green
        '自我成長': '10',  // Red
        '職涯學習': '180'  // Cyan
    }

    if (!book) return null

    const style = book.style || ''
    const hue = categoryColors[style] || '260' // Default to purple if unknown
    const bookId = typeof book.id === 'number' ? book.id : (typeof book.id === 'string' ? book.id.length : 0)
    
    const saturation = 40 + (bookId % 20)          // Slight variation
    const lightness = 45 + (bookId % 15)           // Slight variation

    const spineStyle = {
        width: 30 + (String(book.title || '').length * 2),
        backgroundColor: `hsl(${hue}, ${saturation}%, ${lightness}%)`
    }

    return (
        <div className="book-spine" style={spineStyle} onClick={() => onClick && onClick(book)}>
            <span className="book-title-vertical">{book.title || 'Untitled'}</span>
        </div>
    )
}

export default BookSpine
