package com.aivle.bookapp.service;

import com.aivle.bookapp.domain.Book;
import com.aivle.bookapp.exception.BookNotFoundException;
import com.aivle.bookapp.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookService {
    private final BookRepository bookRepository;

    // 전체 도서 조회
    public List<Book> findAll() {
        return bookRepository.findAll();
    }

    // 도서 상세 조회
    public Book findById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new BookNotFoundException(id));
    }

    // 도서 등록
    public Book create(Book book) {
        // 등록일(createdAt), 수정일(updatedAt) 처리 방식 확인 예정
        return bookRepository.save(book);
    }

    // 도서 부분 수정
    public Book update(Long id, Book book) {
        Book existingBook = findById(id);

        if (book.getTitle() != null) {
            existingBook.setTitle(book.getTitle());
        }

        // 나머지 수정 가능한 필드 처리 추가 예정
        // 수정일(updatedAt) 처리 방식 확인 예정

        return bookRepository.save(existingBook);
    }

    // 도서 삭제
    public void delete(Long id) {
        // 존재하지 않는 도서에 대한 예외 처리 추가 예정
        if (bookRepository.existsById(id)) {
            bookRepository.deleteById(id);
        }
    }

    // 3일차 @Transactional 적용 예정
}