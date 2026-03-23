package mk.finki.ukim.lab_1.service.application;

import mk.finki.ukim.lab_1.events.BookRentedEvent;
import mk.finki.ukim.lab_1.model.domain.Author;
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
import mk.finki.ukim.lab_1.repository.AuthorRepository;
import mk.finki.ukim.lab_1.repository.BookRepository;
import mk.finki.ukim.lab_1.service.domain.BookService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.context.ApplicationEventPublisher;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookServiceImpl implements BookService {

    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;
    private final ApplicationEventPublisher eventPublisher;

    public BookServiceImpl(BookRepository bookRepository, AuthorRepository authorRepository, ApplicationEventPublisher eventPublisher) {
        this.bookRepository = bookRepository;
        this.authorRepository = authorRepository;
        this.eventPublisher = eventPublisher;
    }

    @Override
    public Book create(CreateBookDto dto) {
        Author author = authorRepository.findById(dto.getAuthorId()).orElseThrow();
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
    public Book update(Long id, CreateBookDto dto) {
        Book book = bookRepository.findById(id).orElseThrow();
        book.setName(dto.getName());
        book.setCategory(dto.getCategory());
        book.setAvailableCopies(dto.getAvailableCopies());
        book.setUpdatedAt(LocalDateTime.now());
        return bookRepository.save(book);
    }

    @Override
    public void delete(Long id) {
        bookRepository.deleteById(id);
    }

    @Override
    public Book rent(Long id) {
        Book book = bookRepository.findById(id).orElseThrow();
        if (book.getAvailableCopies() <= 0) {
            throw new RuntimeException("No copies left");
        }
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        Book saved = bookRepository.save(book);
        eventPublisher.publishEvent(new BookRentedEvent(saved));
        return saved;
    }

    @Override
    public List<Book> findAll() {
        return bookRepository.findAll();
    }

    @Override
    public Page<BookListDto> search(Category category, BookState state, Long authorId, Boolean available, int page, int size, String sort) {
        Sort sorting = Sort.by("name");  // default
        if (sort != null && sort.equals("createdAt")) {
            sorting = Sort.by("createdAt");
        }
        PageRequest pageable = PageRequest.of(page, size, sorting);
        return bookRepository.search(category, state, authorId, available, pageable)
                .map(b -> new BookListDto(b.getId(), b.getName(), b.getCategory(), b.getState(), b.getAvailableCopies()));
    }

    @Override
    public List<BookShortView> findAllShort() {
        return bookRepository.findAllShort();
    }

    @Override
    public List<BookDetailsView> findAllDetails() {
        return bookRepository.findAllDetails();
    }

    @Override
    public List<BookWithAuthorAndCountryDto> findAllWithDetails() {
        List<Book> books = bookRepository.findAllWithAuthorAndCountry();
        return books.stream().map(book -> {
            BookWithAuthorAndCountryDto dto = new BookWithAuthorAndCountryDto();
            dto.setId(book.getId());
            dto.setName(book.getName());
            dto.setCategory(book.getCategory());
            dto.setState(book.getState());
            dto.setAvailableCopies(book.getAvailableCopies());
            dto.setAuthorName(book.getAuthor().getName());
            dto.setAuthorSurname(book.getAuthor().getSurname());
            dto.setAuthorCountry(book.getAuthor().getCountry().getName());
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public List<BookViewProjection> findAllFromView() {
        return bookRepository.findAllFromView();
    }

    @Override
    public List<BookStatsProjection> getStats() {
        return bookRepository.getStats();
    }
}