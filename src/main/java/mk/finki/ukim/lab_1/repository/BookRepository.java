package mk.finki.ukim.lab_1.repository;


import mk.finki.ukim.lab_1.model.domain.Book;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepository extends JpaRepository<Book,Long> {
}