package com.aivle.bookapp.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "trash_books")
@Getter
@Setter
@NoArgsConstructor
public class TrashBook {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long originalId;

    @Column(nullable = false, length = 50)
    private String title;

    @Column(nullable = false, length = 30)
    private String author;

    @Column(nullable = false, length = 30)
    private String publisher;

    @Column(nullable = false)
    private String genre;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Column(columnDefinition = "TEXT")
    private String coverPrompt;

    @Column(length = 60)
    private String coverTagline;

    @Column(columnDefinition = "TEXT")
    private String coverImageUrl;

    @Column(columnDefinition = "TEXT")
    private String coverBackgroundUrl;

    private Boolean liked;

    private Instant createdAt;

    private Instant updatedAt;

    private Instant deletedAt;
}