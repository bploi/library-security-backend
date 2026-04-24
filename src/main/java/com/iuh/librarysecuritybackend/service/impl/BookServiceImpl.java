package com.iuh.librarysecuritybackend.service.impl;

import com.iuh.librarysecuritybackend.entity.Book;
import com.iuh.librarysecuritybackend.exception.ResourceNotFoundException;
import com.iuh.librarysecuritybackend.repository.BookRepository;
import com.iuh.librarysecuritybackend.service.BookService;
import org.springframework.stereotype.Service;

import java.time.Year;
import java.util.List;

@Service
public class BookServiceImpl implements BookService {

    private final BookRepository bookRepository;

    public BookServiceImpl(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    @Override
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    @Override
    public Book getBookById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sách với id = " + id));
    }

    @Override
    public Book createBook(Book book) {
        validateBook(book);
        return bookRepository.save(book);
    }

    @Override
    public Book updateBook(Long id, Book book) {
        validateBook(book);
        Book existingBook = getBookById(id);

        existingBook.setTitle(book.getTitle());
        existingBook.setAuthor(book.getAuthor());
        existingBook.setCategory(book.getCategory());
        existingBook.setPublisher(book.getPublisher());
        existingBook.setPublishedYear(book.getPublishedYear());
        existingBook.setQuantity(book.getQuantity());
        existingBook.setDescription(book.getDescription());
        existingBook.setImageUrl(book.getImageUrl());

        return bookRepository.save(existingBook);
    }

    @Override
    public void deleteBook(Long id) {
        Book existingBook = getBookById(id);
        bookRepository.delete(existingBook);
    }

    @Override
    public List<Book> searchBooks(String keyword) {
        return bookRepository.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrCategoryContainingIgnoreCase(
                keyword, keyword, keyword
        );
    }

    private void validateBook(Book book) {
        if (book.getPublishedYear() != null) {
            int currentYear = Year.now().getValue();
            if (book.getPublishedYear() < 0 || book.getPublishedYear() > currentYear) {
                throw new IllegalArgumentException("Published year không hợp lệ");
            }
        }

        if (book.getQuantity() != null && book.getQuantity() < 0) {
            throw new IllegalArgumentException("Quantity không được âm");
        }
    }
}