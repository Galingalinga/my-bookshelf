import React, { useState, useEffect } from 'react'
import Bookshelf from './components/Bookshelf'
import BookModal from './components/BookModal'
import Sidebar from './components/Sidebar'
import initialBooksData from './data/initialBooks.json'

// Ensure initialBooks is always an array
const initialBooks = Array.isArray(initialBooksData) ? initialBooksData : (initialBooksData?.default ? initialBooksData.default : [])

function App() {
    const [books, setBooks] = useState(() => {
        try {
            const saved = localStorage.getItem('bookshelf_data')
            if (saved && saved !== 'undefined') {
                const parsed = JSON.parse(saved)
                return Array.isArray(parsed) ? parsed : initialBooks
            }
            return initialBooks
        } catch (e) {
            console.error('Failed to load books from localStorage:', e)
            return initialBooks
        }
    })

    const [filterStyle, setFilterStyle] = useState('all')
    const [filterStatus, setFilterStatus] = useState('all')
    const [selectedBook, setSelectedBook] = useState(null)
    const [isAddingBook, setIsAddingBook] = useState(false)
    const [theme, setTheme] = useState('light')

    useEffect(() => {
        try {
            localStorage.setItem('bookshelf_data', JSON.stringify(books))
        } catch (e) {
            console.error('Failed to save books to localStorage:', e)
        }
    }, [books])

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light')

    // Defensive array processing
    const safeBooks = Array.isArray(books) ? books : []

    const filteredBooks = safeBooks
        .filter(book => {
            if (!book) return false
            const matchStyle = filterStyle === 'all' || book.style === filterStyle
            const matchStatus = filterStatus === 'all' || book.status === filterStatus
            return matchStyle && matchStatus
        })
        .sort((a, b) => {
            if (filterStyle === 'all') {
                const styleA = (a && a.style) || ''
                const styleB = (b && b.style) || ''
                return String(styleA).localeCompare(String(styleB), 'zh-TW')
            }
            return 0
        })

    const styles = [...new Set(safeBooks.filter(b => b && b.style).map(b => b.style))]

    const statuses = [
        { value: 'unread', label: '未讀' },
        { value: 'reading', label: '閱讀中' },
        { value: 'finished', label: '已讀' }
    ]

    const finishedCount = safeBooks.filter(b => b && b.status === 'finished').length
    const readingGoal = 12

    const handleUpdateBook = (updatedBook) => {
        setBooks(prev => {
            const prevArr = Array.isArray(prev) ? prev : []
            return prevArr.map(b => b && b.id === updatedBook.id ? updatedBook : b)
        })
        setSelectedBook(null)
    }

    const handleDeleteBook = (id) => {
        if (window.confirm('確定要刪除這本書嗎？')) {
            setBooks(prev => {
                const prevArr = Array.isArray(prev) ? prev : []
                return prevArr.filter(b => b && b.id !== id)
            })
            setSelectedBook(null)
        }
    }

    const handleAddBook = (newBook) => {
        const bookWithId = { ...newBook, id: Date.now() }
        setBooks(prev => {
            const prevArr = Array.isArray(prev) ? prev : []
            return [...prevArr, bookWithId]
        })
        setIsAddingBook(false)
    }

    const handleRandomRecommend = () => {
        const currentBooks = safeBooks.filter(b => b)
        if (currentBooks.length === 0) return
        const randomIndex = Math.floor(Math.random() * currentBooks.length)
        setSelectedBook(currentBooks[randomIndex])
    }

    const handleResetData = () => {
        if (window.confirm('確定要同步最新的書籍分類資料嗎？這將會覆蓋您目前的分類調整。')) {
            setBooks(initialBooks)
            localStorage.removeItem('bookshelf_data')
            window.location.reload()
        }
    }

    return (
        <div className="app-container">
            <Sidebar
                styles={styles}
                activeStyle={filterStyle}
                onStyleChange={setFilterStyle}
                books={safeBooks}
                onReset={handleResetData}
                onAdd={() => setIsAddingBook(true)}
                theme={theme}
                onToggleTheme={toggleTheme}
                onRecommend={handleRandomRecommend}
            />

            <main className="main-content">
                <div className="container">
                    <header>
                        <h1>Galing's Bookshelf</h1>

                        <div className="progress-container">
                            <span className="progress-label">2026 閱讀年度目標: {finishedCount} / {readingGoal} 本</span>
                            <div className="progress-bar-outer">
                                <div
                                    className="progress-bar-inner"
                                    style={{ width: `${Math.min((finishedCount / readingGoal) * 100, 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    </header>

                    <div className="filters">
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                            <option value="all">所有狀態</option>
                            {statuses.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                        </select>
                    </div>

                    <Bookshelf books={filteredBooks} onBookClick={setSelectedBook} />

                    {isAddingBook && (
                        <BookModal
                            book={{ title: '', author: '', publisher: '', style: '文學', status: 'unread', rating: 0, notes: '' }}
                            onClose={() => setIsAddingBook(false)}
                            onSave={handleAddBook}
                            isNew={true}
                        />
                    )}

                    {selectedBook && (
                        <BookModal
                            book={selectedBook}
                            onClose={() => setSelectedBook(null)}
                            onSave={handleUpdateBook}
                            onDelete={handleDeleteBook}
                        />
                    )}
                </div>
            </main>
        </div>
    )
}

export default App
