import React from 'react'
import BookSpine from './BookSpine'

const Bookshelf = ({ books, onBookClick }) => {
    // Ensure books is an array
    const safeBooks = Array.isArray(books) ? books : []

    // Divide books into 3 shelves (max 10 per shelf)
    const shelves = [
        safeBooks.slice(0, 10),
        safeBooks.slice(10, 20),
        safeBooks.slice(20, 30)
    ]

    return (
        <div className="bookshelf-container">
            {shelves.map((shelfBooks, idx) => (
                <div key={idx} className="shelf">
                    {shelfBooks.map(book => (
                        book ? (
                            <BookSpine
                                key={book.id || Math.random()}
                                book={book}
                                onClick={() => onBookClick && onBookClick(book)}
                            />
                        ) : null
                    ))}
                </div>
            ))}
        </div>
    )
}

export default Bookshelf
