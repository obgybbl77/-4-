package com.aivle.bookapp.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import jakarta.validation.constraints.NotBlank;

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

    @NotBlank(message = "제목은 필수입니다. ")
    @Column(nullable = false, length = 200)
    private String title;

    @NotBlank(message = "저자를 입력해 주세요.")
    @Column(nullable = false)
    private String author;

    @NotBlank(message = "출판사를 입력해 주세요.")
    private String publisher;
    @NotBlank(message = "장르를 선택해주세요. ")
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