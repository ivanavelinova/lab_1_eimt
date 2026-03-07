package mk.finki.ukim.lab_1.repository;

import mk.finki.ukim.lab_1.model.domain.Author;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthorRepository extends JpaRepository<Author,Long> {
}