package mk.finki.ukim.lab_1.events;


import mk.finki.ukim.lab_1.model.domain.Book;

public class BookRentedEvent {

    private final Book book;

    public BookRentedEvent(Book book) {
        this.book = book;
    }

    public Book getBook() {
        return book;
    }
}