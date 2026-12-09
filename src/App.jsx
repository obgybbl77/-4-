import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import BookList from './components/BookList';
import BookDetail from './components/BookDetail';
import BookForm from './components/BookForm';
import CoverGenerator from './components/CoverGenerator';
import TrashList from './components/TrashList';
import BookShelf from './components/BookShelf';
import {composeBookCover} from './utils/composeBookCover';
 
const BOOKS_URL = import.meta.env.VITE_BOOKS_URL || 'http://localhost:8080/books';
const TRASH_URL = BOOKS_URL.replace(/\/books$/, '/trash');
 
async function request(url, method = 'GET', body) {
  const options = {method};
  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const res = await fetch(url, options);
  if (!res.ok) {
  const data = await res.json().catch(() => null);
  const message = data && data.message ? data.message : `서버 요청에 실패했어요 ${res.status}`;
  throw new Error(message);
}
  if (res.status === 204) return null;
  return res.json();
}
 
function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  const [page, setPage] = useState('list');          
  const [selectedId, setSelectedId] = useState(null); 
  const [selectedBook, setSelectedBook] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [listKey, setListKey] = useState(0);
  const [trashBooks, setTrashBooks] = useState([]);
  const [viewMode, setViewMode] = useState('list');
 
  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 2000);
  };
 
 
  // 서버에서 도서 목록 불러오기 (처음 켤 때 + 목록으로 돌아올 때)
  async function loadBooks() {
    try {
      const data = await request(BOOKS_URL);
      setBooks(data);
    } catch (err) {
      console.error(err);
      setError('도서를 불러오지 못했어요.');
    } finally {
      setLoading(false);
    }
  }
 
  useEffect(() => {
    loadBooks();
  }, []);
 
  useEffect(() => {
    if (selectedId === null) return;
    async function loadBook() {
      try {
        const data = await request(`${BOOKS_URL}/${selectedId}`);
        setSelectedBook(data);
      } catch (err) {
        console.error(err);
        showMessage(err.message, 'error'); // 서버 메시지: "도서를 찾을 수 없습니다. id=…"
        goList();                          // 빈 화면 대신 목록으로 돌아가기
      }
    }
    loadBook();
  }, [selectedId]);
 
  // 화면 이동 함수
  const goList = () => {
    setPage('list');
    setSelectedId(null);
    setSelectedBook(null);
    setListKey(listKey + 1); // 검색어 · 장르 · 즐겨찾기 필터 초기화
    loadBooks();             // 서버 최신 목록 다시 받기
  };
  const goDetail = (id) => { setSelectedId(id); setPage('detail'); };
  const goCreate = () => setPage('create');
  const goEdit = () => setPage('edit');
  const goGenerateCover = () => setPage('generate');
 
  const goTrash = async () => {
    try {
      const data = await request(TRASH_URL);
      setTrashBooks(data);
      setPage('trash');
    } catch (err) {
      console.error(err);
      showMessage(err.message, 'error');
    }
  };
 
  const handleRestore = async (trashId) => {
    try {
      await request(`${TRASH_URL}/${trashId}/restore`, 'POST');
      setTrashBooks(trashBooks.filter((t) => t.id !== trashId));
      showMessage('도서를 복원했어요.', 'success');
    } catch (err) {
      console.error(err);
      showMessage(err.message, 'error');
    }
  };
 
  const handleDeleteForever = async (trashId) => {
    if (!confirm('영구삭제하면 되돌릴 수 없어요. 삭제할까요?')) return;
    try {
      await request(`${TRASH_URL}/${trashId}`, 'DELETE');
      setTrashBooks(trashBooks.filter((t) => t.id !== trashId));
      showMessage('도서를 영구삭제했어요.', 'success');
    } catch (err) {
      console.error(err);
      showMessage(err.message, 'error');
    }
  };
 
  // 도서 등록 (POST)
  const handleAddBook = async (formData) => {
    try {
      const newBook = { ...formData, coverImageUrl: ''};
      const saved = await request(BOOKS_URL, 'POST', newBook);
      setBooks([...books, saved]);
      showMessage('도서가 등록되었어요.', 'success');
      goList();
    } catch (err) {
      console.error(err);
      showMessage(err.message, 'error');
    }
  };
 
  // 도서 수정 (PATCH)
const handleUpdateBook = async (id, formData) => {
  // 1. 변경된 필드만 추출
  const changed = {};
 
  for (const key in formData) {
    if (formData[key] !== (selectedBook[key] ?? '')) {
      changed[key] = formData[key];
    }
  }
 
  // 2. 변경 사항이 없으면 요청하지 않음
  if (Object.keys(changed).length === 0) {
    alert('바뀐 내용이 없어요.');
    return;
  }
 
  try {
    // 3. 표지에 표시되는 텍스트 필드
    const coverTextFields = [
      'title',
      'author',
      'publisher',
      'coverTagline',
    ];
 
    // 4. 표지 텍스트 변경 여부 확인
    const isCoverTextChanged = coverTextFields.some(
      (field) => Object.hasOwn(changed, field)
    );
 
    // 5. 원본 배경 이미지 확인
    const backgroundUrl =
      selectedBook.coverBackgroundUrl;
 
    // 6. 변경된 도서 정보로 자동 재합성
    if (isCoverTextChanged && backgroundUrl) {
      const updatedBookInfo = {
        ...selectedBook,
        ...changed,
      };
 
      changed.coverImageUrl = await composeBookCover(
        backgroundUrl,
        updatedBookInfo
      );
    }
 
    // 7. 도서 정보와 최종 표지를 한 번에 저장
    const updated = await request(
      `${BOOKS_URL}/${id}`,
      'PATCH',
      {
        ...changed,
        updatedAt: new Date().toISOString(),
      }
    );
 
    // 8. React 상태 갱신
    setBooks((prev) =>
      prev.map((book) =>
        String(book.id) === String(id)
          ? updated
          : book
      )
    );
 
    setSelectedBook(updated);
 
    showMessage(
      isCoverTextChanged && backgroundUrl
        ? '도서 정보와 표지가 함께 수정되었어요.'
        : isCoverTextChanged && selectedBook.coverImageUrl
          ? '도서 정보는 수정됐지만 표지 원본이 없어 표지를 갱신하지 못했어요.'
          : '도서가 수정되었어요.',
      'success'
    );
 
    goList();
 
  } catch (err) {
    console.error(err);
 
    showMessage(err.message,
      'error'
    );
  }
};
 
 
  // 도서 삭제 (DELETE)
  const handleDeleteBook = async (id) => {
    if (!confirm('휴지통으로 옮길까요?')) return;
    try {
      await request(`${TRASH_URL}/books/${id}`, 'POST');
      setBooks(books.filter((b) => b.id !== id));
      showMessage('휴지통으로 옮겼어요.', 'success');
      goList();
    } catch (err) {
      console.error(err);
      showMessage(err.message, 'error');
    }
  };
 
  const handleToggleLike = async (book) => {
    try {
      const updated = await request(`${BOOKS_URL}/${book.id}`, 'PATCH', { liked: !book.liked });
      setBooks(books.map((b) => (b.id === book.id ? updated : b)));
    } catch (err) {
      console.error(err);
      showMessage(err.message, 'error');
    }
  };
 
  const handleSaveCover = async (id, coverData) => {
    const updatedBook = await request(`${BOOKS_URL}/${id}`, 'PATCH', coverData);
    setBooks((prev) =>
      prev.map((book) => (String(book.id) === String(id) ? updatedBook : book))
    );
    setSelectedBook(updatedBook);
    goDetail(id);
  };
 
 
 
// 화면 처리 순서
  const renderContent = () => {
    // 1. 로딩 중
    if (loading) {
      return (
        <div className="status-box">
          <div className="spinner"></div>
          <p>도서를 불러오는 중...</p>
        </div>
      );
    }
 
    // 2. 서버 에러
    if (error) {
      return (
        <div className="status-box status-error">
          <p className="status-title">⚠️ {error}</p>
          <p>백엔드 서버(8080)가 켜져 있는지 확인해 주세요.</p>
          <button onClick={() => window.location.reload()}>다시 시도</button>
        </div>
      );
    }
 
    // 3. 정상 호출 — 기존 화면
    return (
      <>
        {page === 'list' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div className="view-toggle">
              <button className={viewMode === 'list' ? 'active' : ''} onClick={() => setViewMode('list')}>목록 보기</button>
              <button className={viewMode === 'shelf' ? 'active' : ''} onClick={() => setViewMode('shelf')}>📚 책장 보기</button>
            </div>
            <button onClick={goTrash}>🗑 휴지통</button>
          </div>
        )}
 
        {page === 'list' && viewMode === 'shelf' && (
          <BookShelf books={books} onSelect={goDetail} />
        )}
 
        {page === 'list' && viewMode === 'list' && (
          <BookList key={listKey} books={books} onSelect={goDetail} onCreate={goCreate} onToggleLike={handleToggleLike} />
        )}
 
        {page === 'detail' && selectedBook && (
          <BookDetail
            book={selectedBook}
            onBack={goList}
            onEdit={goEdit}
            onDelete={() => handleDeleteBook(selectedBook.id)}
            onGenerate={goGenerateCover}
          />
        )}
 
        {page === 'create' && (
          <BookForm
            onSave={handleAddBook}
            onCancel={goList}
          />
        )}
 
        {page === 'edit' && selectedBook && (
          <BookForm
            initialBook={selectedBook}
            onSave={(data) => handleUpdateBook(selectedBook.id, data)}
            onCancel={() => goDetail(selectedBook.id)}
          />
        )}
 
        {page === 'trash' && (
          <TrashList
            items={trashBooks}
            onRestore={handleRestore}
            onDeleteForever={handleDeleteForever}
            onBack={goList}
          />
        )}
 
        {page === 'generate' && selectedBook && (
          <CoverGenerator
            key={selectedBook.id}
            book={selectedBook}
            onBack={() => goDetail(selectedBook.id)}
            onSave={handleSaveCover}
          />
        )}
      </>
    );
  };
 
 
  return (
    <>
      <Header onCreate={goCreate} onList={goList} />
      {message.text && (
        <p className={`message ${message.type}`}>{message.text}</p>
      )}
 
      <main>{renderContent()}</main>
 
    </>
  );
}
 
export default App;
 