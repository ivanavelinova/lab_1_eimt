package mk.finki.ukim.lab_1.model.dto;

import mk.finki.ukim.lab_1.model.domain.Book;

import java.util.List;

public record DisplayBookDto(
        Long id,
        String name,
        String category,
        String state,
        Integer availableCopies,
        Long authorId,
        String authorName
) {

    public static DisplayBookDto from(Book book) {
        return new DisplayBookDto(
                book.getId(),
                book.getName(),
                book.getCategory().name(),
                book.getState().name(),
                book.getAvailableCopies(),
                book.getAuthor().getId(),
                book.getAuthor().getName() + " " + book.getAuthor().getSurname()
        );
    }

    public static List<DisplayBookDto> from(List<Book> books) {
        return books.stream()
                .map(DisplayBookDto::from)
                .toList();
    }
}