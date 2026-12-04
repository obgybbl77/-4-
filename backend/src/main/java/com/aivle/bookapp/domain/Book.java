package com.aivle.bookapp.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "books")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false)
    private String author;

    private String publisher;

    private String genre;

    @Column(length = 2000)
    private String content;

    @Column(length = 2000)
    private String coverPrompt;

    private String coverTagline;


    @Column(columnDefinition = "TEXT")
    private String coverImageUrl;

    private Boolean liked;

    private String createdAt;

    private String updatedAt;
}