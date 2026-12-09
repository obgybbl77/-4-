package com.aivle.bookapp.exception;

public class TrashNotFoundException extends RuntimeException {
    public TrashNotFoundException(Long id) {
        super("휴지통에서 도서를 찾을 수 없습니다. id=" + id);
    }
}