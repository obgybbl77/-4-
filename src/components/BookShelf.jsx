import { useState } from 'react';
import './BookShelf.css';
import { GENRES } from './BookForm';
 
const SPINE_COLORS = {
  '소설': '#8c2f39',
  '에세이': '#b8682e',
  '시': '#5b4b8a',
  '인문': '#3d5a40',
  '과학': '#1f5f8b',
  '기술/IT': '#2b2d42',
  '경제/경영': '#7a6a2f',
  '자기개발': '#2f7a6a',
};
 
const PER_SHELF = 10;
 
const shortTitle = (title) => (title.length > 8 ? `${title.slice(0, 8)}…` : title);
 
const thickness = (book) => {
  const length = book.content ? book.content.length : 0;
  return Math.round(34 + Math.min(length, 300) / 300 * 26);
};
 
const bookHeight = (book) => 196 + (Number(book.id) % 4) * 8;
 
function BookShelf({ books, onSelect }) {
  const [opened, setOpened] = useState(null);
  const [flipped, setFlipped] = useState(false);
 
  const openBook = (book) => {
    setOpened(book);
    setFlipped(false);
    setTimeout(() => setFlipped(true), 60);
  };
 
  const closeBook = () => {
    setFlipped(false);
    setTimeout(() => setOpened(null), 650);
  };
 
  if (books.length === 0) {
    return (
      <div className="status-box">
        <p className="status-title">📚 책장이 비어 있어요</p>
      </div>
    );
  }
 
  const genreList = [...GENRES, ...new Set(books.map((b) => b.genre).filter((g) => !GENRES.includes(g)))];
 
  const items = [];
  genreList.forEach((genre) => {
    const genreBooks = books.filter((b) => b.genre === genre);
    if (genreBooks.length === 0) return;
    items.push({ type: 'divider', genre, total: genreBooks.length });
    genreBooks.forEach((book) => items.push({ type: 'book', book }));
  });
 
  const shelves = [];
  for (let i = 0; i < items.length; i += PER_SHELF) {
    shelves.push(items.slice(i, i + PER_SHELF));
  }
 
  return (
    <div className="bookcase">
      <div className="bookcase-crown">
        <span className="crown-plate">나의 서재</span>
        <small>책 {books.length}권 · 책을 클릭하면 펼쳐 볼 수 있어요</small>
      </div>
      <div className="bookcase-body">
 
      {shelves.map((shelf, index) => (
        <div className="shelf-row" key={index}>
          <div className="shelf-books">
            {shelf.map((item) => {
              if (item.type === 'divider') {
                return (
                  <div className="genre-divider" key={`divider-${item.genre}`}>
                    <span>{item.genre}</span>
                    <small>{item.total}권</small>
                  </div>
                );
              }
              const book = item.book;
              const color = SPINE_COLORS[book.genre] || '#555';
              const spineStyle = book.coverImageUrl
                ? { backgroundColor: color, '--cover': `url(${book.coverImageUrl})` }
                : { backgroundColor: color };
 
              return (
                <button
                  type="button"
                  key={book.id}
                  className="shelf-book"
                  style={{ '--w': `${thickness(book)}px`, '--h': `${bookHeight(book)}px` }}
                  onClick={() => openBook(book)}
                  title={`${book.title} - ${book.author}`}
                >
                  <div className="book3d">
                    <div className={book.coverImageUrl ? 'book-face book-spine has-cover' : 'book-face book-spine'} style={spineStyle}>
                      {book.liked && <span className="book-ribbon"></span>}
                      <span className="spine-band"></span>
                      <span className="spine-title">{shortTitle(book.title)}</span>
                      <span className="spine-author">{book.author}</span>
                      <span className="spine-band"></span>
                    </div>
                    <div className="book-face book-front">
                      {book.coverImageUrl ? (
                        <img src={book.coverImageUrl} alt={`${book.title} 표지`} />
                      ) : (
                        <div className="front-empty" style={{ backgroundColor: color }}>
                          <strong>{book.title}</strong>
                          <span>{book.author}</span>
                        </div>
                      )}
                    </div>
                    <div className="book-face book-pages"></div>
                  </div>
                </button>
              );
            })}
            <span className="bookend"></span>
          </div>
          <div className="shelf-board"></div>
        </div>
      ))}
      </div>
      <div className="bookcase-base"></div>
 
      {opened && (
        <div className="book-modal" onClick={closeBook}>
          <div
            className={flipped ? 'open-book is-open' : 'open-book'}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="page page-right">
              <span className="page-genre">{opened.genre}</span>
              <p className="page-content">{opened.content || '등록된 내용이 없어요.'}</p>
              <div className="page-actions">
                <button type="button" onClick={() => onSelect(opened.id)}>상세 보기</button>
                <button type="button" onClick={closeBook}>닫기</button>
              </div>
            </div>
            <div className="cover-leaf">
              <div className="leaf-front">
                {opened.coverImageUrl ? (
                  <img src={opened.coverImageUrl} alt={`${opened.title} 표지`} />
                ) : (
                  <div className="front-empty" style={{ backgroundColor: SPINE_COLORS[opened.genre] || '#555' }}>
                    <strong>{opened.title}</strong>
                    <span>{opened.author}</span>
                  </div>
                )}
              </div>
              <div className="leaf-back page">
                <h3>{opened.title}</h3>
                <p>{opened.author}</p>
                <p className="leaf-publisher">{opened.publisher}</p>
                {opened.liked && <p className="leaf-liked">♥ 즐겨찾기한 책</p>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
 
export default BookShelf;
 