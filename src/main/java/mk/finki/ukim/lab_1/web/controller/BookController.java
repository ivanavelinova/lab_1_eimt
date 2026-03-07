package mk.finki.ukim.lab_1.web.controller;


import jakarta.validation.Valid;
import mk.finki.ukim.lab_1.model.domain.Book;
import mk.finki.ukim.lab_1.model.dto.CreateBookDto;
import mk.finki.ukim.lab_1.service.domain.BookService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService){
        this.bookService=bookService;
    }


    @GetMapping
    public List<Book> findAll() {
        return bookService.findAll();
    }
    @PostMapping
    public Book create(@Valid @RequestBody CreateBookDto dto){
        return bookService.create(dto);
    }

    @PutMapping("/{id}")
    public Book update(@PathVariable Long id,
                       @Valid @RequestBody CreateBookDto dto){
        return bookService.update(id,dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        bookService.delete(id);
    }

    @PutMapping("/{id}/rent")
    public Book rent(@PathVariable Long id){
        return bookService.rent(id);
    }
}
