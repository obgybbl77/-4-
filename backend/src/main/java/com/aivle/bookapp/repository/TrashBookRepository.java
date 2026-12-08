package com.aivle.bookapp.repository;

import com.aivle.bookapp.domain.TrashBook;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TrashBookRepository extends JpaRepository<TrashBook, Long> {

    List<TrashBook> findAllByOrderByDeletedAtDesc();
}