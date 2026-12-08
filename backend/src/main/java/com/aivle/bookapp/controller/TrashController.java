package com.aivle.bookapp.controller;

import com.aivle.bookapp.domain.Book;
import com.aivle.bookapp.domain.TrashBook;
import com.aivle.bookapp.service.TrashService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/trash")
@RequiredArgsConstructor
public class TrashController {
    private final TrashService trashService;

    @GetMapping
    public List<TrashBook> getAll() {
        return trashService.findAll();
    }

    @PostMapping("/books/{bookId}")
    public ResponseEntity<TrashBook> moveToTrash(@PathVariable Long bookId) {
        TrashBook trash = trashService.moveToTrash(bookId);
        return ResponseEntity.status(HttpStatus.CREATED).body(trash);
    }

    @PostMapping("/{id}/restore")
    public ResponseEntity<Book> restore(@PathVariable Long id) {
        Book book = trashService.restore(id);
        return ResponseEntity.status(HttpStatus.CREATED).body(book);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePermanently(@PathVariable Long id) {
        trashService.deletePermanently(id);
        return ResponseEntity.noContent().build();
    }
}