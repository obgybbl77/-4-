package com.aivle.bookapp.domain;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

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
    @Size(max = 50,  message = "제목은 50자 이내로 입력해 주세요.")
    @Column(nullable = false, length = 50)
    private String title;

    @NotBlank(message = "저자를 입력해 주세요.")
    @Size(max = 30, message = "저자는 30자 이내로 입력해 주세요.")
    @Column(nullable = false, length = 30)
    private String author;

    @NotBlank(message = "출판사를 입력해 주세요.")
    @Size(max = 30,  message = "출판사는 30자 이내로 입력해 주세요.")
    @Column(nullable = false, length = 30)
    private String publisher;

    @NotBlank(message = "장르를 선택해주세요. ")
    @Pattern(regexp = "소설|에세이|시|인문|과학|기술/IT|경제/경영|자기개발", message = "장르를 선택해 주세요.")
    @Column(nullable = false)
    private String genre;

    @Size(max = 500,  message = "도서 내용은 500자 이내로 입력해 주세요.")
    @Column(columnDefinition = "TEXT")
    private String content;

    @Size(max = 300,  message = "표지 생성 문구는 300자 이내로 입력해 주세요.")
    @Column(columnDefinition = "TEXT")
    private String coverPrompt;

    @Size(max = 60, message = "표지 한 줄 소개는 60자 이내로 입력해 주세요.")
    @Column(length = 60)
    private String coverTagline;

    @Column(columnDefinition = "TEXT")
    private String coverImageUrl;

    // AI가 생성한 글자 없는 배경 이미지를 별도로 보존
    @Column(columnDefinition = "TEXT")
    private String coverBackgroundUrl;

    // 등록 기본값 false는 Service에서 처리
    private Boolean liked;

    // 등록 시각은 Service에서 처리
    private Instant createdAt;

    // 수정 시각은 Service에서 처리
    private Instant updatedAt;
}