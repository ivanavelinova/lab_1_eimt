package mk.finki.ukim.lab_1.model.dto;

import mk.finki.ukim.lab_1.model.domain.Book;

import java.time.LocalDateTime;

public record DisplayBookDetailsDto(
        Long id,
        String name,
        String category,
        String state,
        Integer availableCopies,
        Long authorId,
        String authorName,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {

    public static DisplayBookDetailsDto from(Book book) {
        return new DisplayBookDetailsDto(
                book.getId(),
                book.getName(),
                book.getCategory().name(),
                book.getState().name(),
                book.getAvailableCopies(),
                book.getAuthor().getId(),
                book.getAuthor().getName() + " " + book.getAuthor().getSurname(),
                book.getCreatedAt(),
                book.getUpdatedAt()
        );
    }
}