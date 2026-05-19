package mk.finki.ukim.lab_1.service.application.impl;


import mk.finki.ukim.lab_1.model.domain.Author;
import mk.finki.ukim.lab_1.model.domain.Book;
import mk.finki.ukim.lab_1.model.dto.*;
import mk.finki.ukim.lab_1.model.exception.AuthorNotFoundException;
import mk.finki.ukim.lab_1.service.application.BookApplicationService;
import mk.finki.ukim.lab_1.service.domain.AuthorService;
import mk.finki.ukim.lab_1.service.domain.BookService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookApplicationServiceImpl implements BookApplicationService {

    private final BookService bookService;
    private final AuthorService authorService;

    public BookApplicationServiceImpl(
            BookService bookService,
            AuthorService authorService
    ) {
        this.bookService = bookService;
        this.authorService = authorService;
    }

    @Override
    public Optional<DisplayBookDto> findById(Long id) {
        return bookService.findById(id)
                .map(DisplayBookDto::from);
    }

    @Override
    public Optional<DisplayBookDetailsDto> findWithDetailsById(Long id) {
        return bookService.findById(id)
                .map(DisplayBookDetailsDto::from);
    }

    @Override
    public List<DisplayBookDto> findAll() {
        return DisplayBookDto.from(bookService.findAll());
    }

    @Override
    public DisplayBookDto create(CreateBookDto dto) {
        Author author = authorService.findById(dto.authorId())
                .orElseThrow(() -> new AuthorNotFoundException(dto.authorId()));

        Book book = dto.toBook(author);
        return DisplayBookDto.from(bookService.create(book));
    }

    @Override
    public Optional<DisplayBookDto> update(Long id, CreateBookDto dto) {

        Author author = authorService.findById(dto.authorId())
                .orElseThrow(() -> new AuthorNotFoundException(dto.authorId()));

        return bookService.findById(id)
                .map(existing -> {
                    existing.setName(dto.name());
                    existing.setCategory(dto.category());
                    existing.setState(dto.state());
                    existing.setAvailableCopies(dto.availableCopies());
                    existing.setAuthor(author);

                    return DisplayBookDto.from(bookService.create(existing));
                });
    }

    @Override
    public Optional<DisplayBookDto> delete(Long id) {
        return bookService.deleteById(id)
                .map(DisplayBookDto::from);
    }
}