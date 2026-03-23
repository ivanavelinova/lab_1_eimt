package mk.finki.ukim.lab_1.repository;

import mk.finki.ukim.lab_1.model.domain.Book;
import mk.finki.ukim.lab_1.model.domain.BookState;
import mk.finki.ukim.lab_1.model.domain.Category;
import mk.finki.ukim.lab_1.model.projection.BookDetailsView;
import mk.finki.ukim.lab_1.model.projection.BookShortView;
import mk.finki.ukim.lab_1.model.projection.BookStatsProjection;
import mk.finki.ukim.lab_1.model.projection.BookViewProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long> {

    @Query("""
        SELECT b FROM Book b
        WHERE (:category IS NULL OR b.category = :category)
        AND (:state IS NULL OR b.state = :state)
        AND (:authorId IS NULL OR b.author.id = :authorId)
        AND (:available IS NULL OR 
             (:available = true AND b.availableCopies > 0) OR
             (:available = false AND b.availableCopies = 0))
    """)
    Page<Book> search(Category category, BookState state, Long authorId, Boolean available, Pageable pageable);

    @Query("""
        SELECT b.id as id,
               b.name as name,
               b.category as category,
               b.state as state,
               b.availableCopies as availableCopies
        FROM Book b
    """)
    List<BookShortView> findAllShort();

    @Query("""
        SELECT b.id as id,
               b.name as name,
               b.category as category,
               b.state as state,
               b.availableCopies as availableCopies,
               a.name as authorName,
               a.surname as authorSurname,
               c.name as authorCountry
        FROM Book b
        JOIN b.author a
        JOIN a.country c
    """)
    List<BookDetailsView> findAllDetails();

    @EntityGraph(attributePaths = {"author", "author.country"})
    @Query("SELECT b FROM Book b")
    List<Book> findAllWithAuthorAndCountry();

    @Query(value = "SELECT * FROM book_view", nativeQuery = true)
    List<BookViewProjection> findAllFromView();

    @Query(value = "SELECT * FROM book_stats", nativeQuery = true)
    List<BookStatsProjection> getStats();
}