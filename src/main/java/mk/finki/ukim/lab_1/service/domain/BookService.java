package mk.finki.ukim.lab_1.service.domain;


import mk.finki.ukim.lab_1.model.domain.Book;
import mk.finki.ukim.lab_1.model.dto.CreateBookDto;

import java.util.List;

public interface BookService {

    Book create(CreateBookDto dto);

    Book update(Long id,CreateBookDto dto);

    void delete(Long id);

    Book rent(Long id);
    List<Book> findAll();
}
