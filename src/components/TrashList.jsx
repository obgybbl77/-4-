function TrashList({ items, onRestore, onDeleteForever, onBack }) {
  return (
    <section className="book-detail">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>🗑 휴지통 ({items.length})</h2>
        <button onClick={onBack}>← 목록으로</button>
      </div>
 
      {items.length === 0 ? (
        <p className="empty-result">휴지통이 비어 있어요.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {items.map((item) => (
            <li
              key={item.id}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid #eee' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {item.coverImageUrl ? (
                  <img
                    src={item.coverImageUrl}
                    alt={item.title}
                    style={{ width: 48, height: 72, objectFit: 'cover', borderRadius: 4, border: '1px solid #ddd' }}
                  />
                ) : (
                  <div style={{ width: 48, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ede4f3', borderRadius: 4, fontSize: 22 }}>
                    📕
                  </div>
                )}
                <div>
                  <p style={{ fontWeight: 'bold', margin: 0 }}>{item.title}</p>
                  <p style={{ fontSize: 13, color: '#6b7280', margin: '4px 0 0' }}>
                    {item.author} · {item.genre} · 삭제 {new Date(item.deletedAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => onRestore(item.id)}>복원</button>
                <button onClick={() => onDeleteForever(item.id)} style={{ color: '#e5484d' }}>영구삭제</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
 
export default TrashList;
 