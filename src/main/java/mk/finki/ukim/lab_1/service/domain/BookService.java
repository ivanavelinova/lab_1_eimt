package mk.finki.ukim.lab_1.service.domain;


import mk.finki.ukim.lab_1.model.domain.Book;
import mk.finki.ukim.lab_1.model.domain.BookState;
import mk.finki.ukim.lab_1.model.domain.Category;
import mk.finki.ukim.lab_1.model.dto.BookListDto;
import mk.finki.ukim.lab_1.model.dto.BookWithAuthorAndCountryDto;
import mk.finki.ukim.lab_1.model.dto.CreateBookDto;
import mk.finki.ukim.lab_1.model.projection.BookDetailsView;
import mk.finki.ukim.lab_1.model.projection.BookShortView;
import mk.finki.ukim.lab_1.model.projection.BookStatsProjection;
import mk.finki.ukim.lab_1.model.projection.BookViewProjection;
import org.springframework.data.domain.Page;

import java.util.List;

public interface BookService {

    Book create(CreateBookDto dto);

    Book update(Long id,CreateBookDto dto);

    void delete(Long id);

    Book rent(Long id);
    List<Book> findAll();
    Page<BookListDto> search(Category category,
                             BookState state,
                             Long authorId,
                             Boolean available,
                             int page,
                             int size,
                             String sort);

    List<BookShortView> findAllShort();
    List<BookDetailsView> findAllDetails();
    List<BookWithAuthorAndCountryDto> findAllWithDetails();
    List<BookViewProjection> findAllFromView();
    List<BookStatsProjection> getStats();
}

