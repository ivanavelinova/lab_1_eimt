package mk.finki.ukim.lab_1.service.domain;

import mk.finki.ukim.lab_1.model.domain.Book;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Optional;

public interface BookService {

    Optional<Book> findById(Long id);

    List<Book> findAll();

    Book create(Book book);

    Optional<Book> update(Long id, Book book);
    Optional<Book> deleteById(Long id);

    Page<Book> findAll(int page, int size, String sortBy);
}