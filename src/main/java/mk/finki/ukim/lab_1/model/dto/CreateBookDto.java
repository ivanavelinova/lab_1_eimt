package mk.finki.ukim.lab_1.model.dto;

import mk.finki.ukim.lab_1.model.domain.Author;
import mk.finki.ukim.lab_1.model.domain.Book;
import mk.finki.ukim.lab_1.model.enums.BookState;
import mk.finki.ukim.lab_1.model.enums.Category;

public record CreateBookDto(
        String name,
        Category category,
        BookState state,
        Integer availableCopies,
        Long authorId
) {

    public Book toBook(Author author) {
        Book book = new Book();

        book.setName(name);
        book.setCategory(category);
        book.setState(state);
        book.setAvailableCopies(availableCopies);
        book.setAuthor(author);

        return book;
    }
}