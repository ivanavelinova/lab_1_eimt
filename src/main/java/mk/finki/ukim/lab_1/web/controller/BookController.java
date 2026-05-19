package mk.finki.ukim.lab_1.web.controller;

import mk.finki.ukim.lab_1.model.dto.CreateBookDto;
import mk.finki.ukim.lab_1.model.dto.DisplayBookDetailsDto;
import mk.finki.ukim.lab_1.model.dto.DisplayBookDto;
import mk.finki.ukim.lab_1.service.application.BookApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookApplicationService bookApplicationService;

    public BookController(BookApplicationService bookApplicationService) {
        this.bookApplicationService = bookApplicationService;
    }

    @GetMapping
    public List<DisplayBookDto> findAll() {
        return bookApplicationService.findAll();
    }

    @GetMapping("/{id}")
    public DisplayBookDetailsDto findById(@PathVariable Long id) {
        return bookApplicationService.findWithDetailsById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
    }

    @PostMapping("/add")
    public DisplayBookDto create(@RequestBody CreateBookDto dto) {
        return bookApplicationService.create(dto);
    }

    @PutMapping("/{id}/edit")
    public DisplayBookDto update(@PathVariable Long id,
                                 @RequestBody CreateBookDto dto) {
        return bookApplicationService.update(id, dto)
                .orElseThrow(() -> new RuntimeException("Book not found"));
    }

    @DeleteMapping("/{id}/delete")
    public DisplayBookDto delete(@PathVariable Long id) {
        return bookApplicationService.delete(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
    }
}