package com.iuh.librarysecuritybackend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "books")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Title không được rỗng")
    @Column(nullable = false)
    private String title;

    @NotBlank(message = "Author không được rỗng")
    @Column(nullable = false)
    private String author;

    private String category;

    private String publisher;

    @Column(name = "published_year")
    private Integer publishedYear;

    @Min(value = 0, message = "Quantity không được âm")
    private Integer quantity;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;
}