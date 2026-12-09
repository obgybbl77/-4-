package com.aivle.bookapp.service;

import com.aivle.bookapp.domain.Book;
import com.aivle.bookapp.domain.TrashBook;
import com.aivle.bookapp.exception.BookNotFoundException;
import com.aivle.bookapp.exception.TrashNotFoundException;
import com.aivle.bookapp.repository.BookRepository;
import com.aivle.bookapp.repository.TrashBookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TrashService {
    private final BookRepository bookRepository;
    private final TrashBookRepository trashBookRepository;

    @Transactional(readOnly = true)
    public List<TrashBook> findAll() {
        return trashBookRepository.findAllByOrderByDeletedAtDesc();
    }

    @Transactional
    public TrashBook moveToTrash(Long bookId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new BookNotFoundException(bookId));

        TrashBook trash = new TrashBook();
        trash.setOriginalId(book.getId());
        trash.setTitle(book.getTitle());
        trash.setAuthor(book.getAuthor());
        trash.setPublisher(book.getPublisher());
        trash.setGenre(book.getGenre());
        trash.setContent(book.getContent());
        trash.setCoverPrompt(book.getCoverPrompt());
        trash.setCoverTagline(book.getCoverTagline());
        trash.setCoverImageUrl(book.getCoverImageUrl());
        trash.setCoverBackgroundUrl(book.getCoverBackgroundUrl());
        trash.setLiked(book.getLiked());
        trash.setCreatedAt(book.getCreatedAt());
        trash.setUpdatedAt(book.getUpdatedAt());
        trash.setDeletedAt(Instant.now());

        TrashBook saved = trashBookRepository.save(trash);
        bookRepository.delete(book);
        return saved;
    }

    @Transactional
    public Book restore(Long trashId) {
        TrashBook trash = trashBookRepository.findById(trashId)
                .orElseThrow(() -> new TrashNotFoundException(trashId));

        Book book = new Book();
        book.setTitle(trash.getTitle());
        book.setAuthor(trash.getAuthor());
        book.setPublisher(trash.getPublisher());
        book.setGenre(trash.getGenre());
        book.setContent(trash.getContent());
        book.setCoverPrompt(trash.getCoverPrompt());
        book.setCoverTagline(trash.getCoverTagline());
        book.setCoverImageUrl(trash.getCoverImageUrl());
        book.setCoverBackgroundUrl(trash.getCoverBackgroundUrl());
        book.setLiked(trash.getLiked());
        book.setCreatedAt(trash.getCreatedAt());
        book.setUpdatedAt(Instant.now());

        Book restored = bookRepository.save(book);
        trashBookRepository.delete(trash);
        return restored;
    }

    @Transactional
    public void deletePermanently(Long trashId) {
        if (!trashBookRepository.existsById(trashId)) {
            throw new TrashNotFoundException(trashId);
        }
        trashBookRepository.deleteById(trashId);
    }
}