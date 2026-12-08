package com.aivle.bookapp.service;

import com.aivle.bookapp.domain.Book;
import com.aivle.bookapp.exception.BookNotFoundException;
import com.aivle.bookapp.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.Instant;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookService {
    private final BookRepository bookRepository;

    // 전체 도서 조회
    @Transactional(readOnly = true)
    public List<Book> findAll() {
        return bookRepository.findAll();
    }


    // 도서 상세 조회
    @Transactional(readOnly = true)
    public Book findById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new BookNotFoundException(id));
    }

    // 도서 등록
    @Transactional
    public Book create(Book book) {
        checkCoverImageUrl(book.getCoverImageUrl());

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
    @Transactional
    public Book update(Long id, Book book) {
        Book existingBook = findById(id);

        checkText(book.getTitle(), true, 50, "제목을 입력해주세요", "제목은 50자 이내로 입력해 주세요.");

        checkText(book.getAuthor(), true, 30, "저자를 입력해 주세요. ", "저자는 30자 이내로 입력해 주세요.");

        checkText(book.getPublisher(), true, 30, "출판사를 입력해 주세요. ", "출판사는 30자 이내로 입력해 주세요.");

        checkText(book.getContent(), false, 500, null, "도서내용은 500자 이내로 입력해 주세요.");

        checkText(book.getCoverTagline(), false, 60, null, "표지 한 줄 소개는 60자 이내로 입력해 주세요.");

        checkText(book.getCoverPrompt(), false, 300, null, "표시생성문구는 300자 이내로 입력해 주세요.");

        if (book.getGenre() != null && !GENRES.contains(book.getGenre())){
            throw new IllegalArgumentException(("장르를 선택해 주세요. "));

        }

        checkCoverImageUrl(book.getCoverImageUrl());
        checkCoverImageUrl(book.getCoverBackgroundUrl());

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

        // PATCH 요청에 배경 이미지가 포함된 경우 DB에 반영
        if (book.getCoverBackgroundUrl() != null) {
            existingBook.setCoverBackgroundUrl(book.getCoverBackgroundUrl());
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
    @Transactional
    public void delete(Long id) {
        if (bookRepository.existsById(id)) {
            bookRepository.deleteById(id);
        } else {
            throw new BookNotFoundException(id);
        }
    }

    private static final List<String> GENRES=
            List.of("소설", "에세이", "시","인문","과학", "기술/IT", "경제/경영", "자기개발");

    private void checkText(String value, boolean required, int max, String emptyMag, String maxMsg){
        if (value==null) return;
        if (required&&value.isBlank()){
            throw new IllegalArgumentException((emptyMag));
        }else if (value.length()>max){
            throw new IllegalArgumentException(maxMsg);
        }
    }

    private void checkCoverImageUrl(String url) {
        if (url == null || url.isEmpty()) return;
        if (!url.startsWith("data:image/") && !url.startsWith("http://") && !url.startsWith("https://")) {
            throw new IllegalArgumentException("표지 이미지 형식이 올바르지 않습니다.");
        }
    }

}