package mk.finki.ukim.lab_1.web.controller;

import jakarta.validation.Valid;
import mk.finki.ukim.lab_1.model.domain.Book;
import mk.finki.ukim.lab_1.model.domain.BookState;
import mk.finki.ukim.lab_1.model.domain.Category;
import mk.finki.ukim.lab_1.model.dto.BookListDto;
import mk.finki.ukim.lab_1.model.dto.BookWithAuthorAndCountryDto;
import mk.finki.ukim.lab_1.model.dto.CreateBookDto;
import mk.finki.ukim.lab_1.model.projection.BookStatsProjection;
import mk.finki.ukim.lab_1.service.domain.BookService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;
import mk.finki.ukim.lab_1.model.projection.BookShortView;
import mk.finki.ukim.lab_1.model.projection.BookDetailsView;
import mk.finki.ukim.lab_1.model.projection.BookViewProjection;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService){
        this.bookService = bookService;
    }

    @GetMapping
    public List<Book> findAll() {
        return bookService.findAll();
    }

    @PostMapping
    public Book create(@Valid @RequestBody CreateBookDto dto) {
        return bookService.create(dto);
    }

    @PutMapping("/{id}")
    public Book update(@PathVariable Long id, @Valid @RequestBody CreateBookDto dto) {
        return bookService.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        bookService.delete(id);
    }

    @PutMapping("/{id}/rent")
    public Book rent(@PathVariable Long id) {
        return bookService.rent(id);
    }

    @GetMapping("/search")
    public Page<BookListDto> search(
            @RequestParam(required = false) Category category,
            @RequestParam(required = false) BookState state,
            @RequestParam(required = false) Long authorId,
            @RequestParam(required = false) Boolean available,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "5") String sort) {
        return bookService.search(category, state, authorId, available, page, size, sort);
    }

    @GetMapping("/short")
    public List<BookShortView> findAllShort() {
        return bookService.findAllShort();
    }

    @GetMapping("/details")
    public List<BookDetailsView> findAllDetails() {
        return bookService.findAllDetails();
    }

    @GetMapping("/with-details")
    public List<BookWithAuthorAndCountryDto> findAllWithDetails() {
        return bookService.findAllWithDetails();
    }

    @GetMapping("/view")
    public List<BookViewProjection> getFromView() {
        return bookService.findAllFromView();
    }

    @GetMapping("/stats")
    public List<BookStatsProjection> stats() {
        return bookService.getStats();
    }
}