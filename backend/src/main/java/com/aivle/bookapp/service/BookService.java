package com.aivle.bookapp.service;

import com.aivle.bookapp.domain.Book;
import com.aivle.bookapp.exception.BookNotFoundException;
import com.aivle.bookapp.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.Instant;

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

        // ID는 서버에서 자동 생성
        book.setId(null);

        // 즐겨찾기 기본값 설정
        if (book.getLiked() == null) {
            book.setLiked(false);
        }

        // 선택 입력 항목 기본값 설정
        if (book.getContent() == null || book.getContent().isBlank()) {
            book.setContent("");
        }

        if (book.getCoverPrompt() == null || book.getCoverPrompt().isBlank()) {
            book.setCoverPrompt("");
        }

        if (book.getCoverTagline() == null || book.getCoverTagline().isBlank()) {
            book.setCoverTagline("");
        }

        if (book.getCoverImageUrl() == null || book.getCoverImageUrl().isBlank()) {
            book.setCoverImageUrl("");
        }

        // 등록 시각과 수정 시각 설정
        Instant now = Instant.now();
        book.setCreatedAt(now);
        book.setUpdatedAt(now);

        return bookRepository.save(book);
    }

    // 도서 부분 수정
    public Book update(Long id, Book book) {
        Book existingBook = findById(id);

        // 도서 정보 및 표지 수정 여부
        boolean updated = false;

        if (book.getTitle() != null) {
            existingBook.setTitle(book.getTitle());
            updated = true;
        }

        if (book.getAuthor() != null) {
            existingBook.setAuthor(book.getAuthor());
            updated = true;
        }

        if (book.getPublisher() != null) {
            existingBook.setPublisher(book.getPublisher());
            updated = true;
        }

        if (book.getGenre() != null) {
            existingBook.setGenre(book.getGenre());
            updated = true;
        }

        if (book.getContent() != null) {
            existingBook.setContent(book.getContent());
            updated = true;
        }

        if (book.getCoverPrompt() != null) {
            existingBook.setCoverPrompt(book.getCoverPrompt());
            updated = true;
        }

        if (book.getCoverTagline() != null) {
            existingBook.setCoverTagline(book.getCoverTagline());
            updated = true;
        }

        if (book.getCoverImageUrl() != null) {
            existingBook.setCoverImageUrl(book.getCoverImageUrl());
            updated = true;
        }

        // 즐겨찾기 수정
        if (book.getLiked() != null) {
            existingBook.setLiked(book.getLiked());
        }

        // 도서 정보 또는 표지 수정 요청이 있을 때만 수정 시각 갱신
        if (updated) {
            existingBook.setUpdatedAt(Instant.now());
        }

        return bookRepository.save(existingBook);
    }

    // 도서 삭제
    public void delete(Long id) {
        if (bookRepository.existsById(id)) {
            bookRepository.deleteById(id);
        } else {
            throw new BookNotFoundException(id);
        }
    }

    // 3일차 @Transactional 적용 예정
}