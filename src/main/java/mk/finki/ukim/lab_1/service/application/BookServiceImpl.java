package mk.finki.ukim.lab_1.service.application;


import mk.finki.ukim.lab_1.model.domain.Author;
import mk.finki.ukim.lab_1.model.domain.Book;
import mk.finki.ukim.lab_1.model.domain.BookState;
import mk.finki.ukim.lab_1.model.dto.CreateBookDto;
import mk.finki.ukim.lab_1.repository.AuthorRepository;
import mk.finki.ukim.lab_1.repository.BookRepository;
import mk.finki.ukim.lab_1.service.domain.BookService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookServiceImpl implements BookService {

    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;

    public BookServiceImpl(BookRepository bookRepository,
                           AuthorRepository authorRepository) {
        this.bookRepository = bookRepository;
        this.authorRepository = authorRepository;
    }

    @Override
    public Book create(CreateBookDto dto) {

        Author author = authorRepository.findById(dto.getAuthorId())
                .orElseThrow();

        Book book = new Book();

        book.setName(dto.getName());
        book.setCategory(dto.getCategory());
        book.setAuthor(author);
        book.setState(BookState.GOOD);
        book.setAvailableCopies(dto.getAvailableCopies());
        book.setCreatedAt(LocalDateTime.now());

        return bookRepository.save(book);
    }

    @Override
    public Book update(Long id,CreateBookDto dto){

        Book book=bookRepository.findById(id).orElseThrow();

        book.setName(dto.getName());
        book.setCategory(dto.getCategory());
        book.setAvailableCopies(dto.getAvailableCopies());
        book.setUpdatedAt(LocalDateTime.now());

        return bookRepository.save(book);
    }

    @Override
    public void delete(Long id){
        bookRepository.deleteById(id);
    }

    @Override
    public Book rent(Long id){

        Book book=bookRepository.findById(id).orElseThrow();

        if(book.getAvailableCopies()<=0)
            throw new RuntimeException("No copies left");

        book.setAvailableCopies(book.getAvailableCopies()-1);

        return bookRepository.save(book);
    }
    @Override
    public List<Book> findAll() {
        return bookRepository.findAll();
    }
}