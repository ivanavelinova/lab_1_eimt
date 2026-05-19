package mk.finki.ukim.lab_1.web.controller;

import mk.finki.ukim.lab_1.model.dto.CreateAuthorDto;
import mk.finki.ukim.lab_1.model.dto.DisplayAuthorDto;
import mk.finki.ukim.lab_1.service.application.AuthorApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/authors")
public class AuthorController {

    private final AuthorApplicationService authorApplicationService;

    public AuthorController(AuthorApplicationService authorApplicationService) {
        this.authorApplicationService = authorApplicationService;
    }

    @GetMapping
    public List<DisplayAuthorDto> findAll() {
        return authorApplicationService.findAll();
    }

    @GetMapping("/{id}")
    public DisplayAuthorDto findById(@PathVariable Long id) {
        return authorApplicationService.findById(id)
                .orElseThrow(() -> new RuntimeException("Author not found"));
    }

    @PostMapping("/add")
    public DisplayAuthorDto create(@RequestBody CreateAuthorDto dto) {
        return authorApplicationService.create(dto);
    }

    @PutMapping("/{id}/edit")
    public DisplayAuthorDto update(@PathVariable Long id,
                                   @RequestBody CreateAuthorDto dto) {
        return authorApplicationService.update(id, dto)
                .orElseThrow(() -> new RuntimeException("Author not found"));
    }

    @DeleteMapping("/{id}/delete")
    public DisplayAuthorDto delete(@PathVariable Long id) {
        return authorApplicationService.delete(id)
                .orElseThrow(() -> new RuntimeException("Author not found"));
    }
}