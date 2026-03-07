package mk.finki.ukim.lab_1.repository;

import mk.finki.ukim.lab_1.model.domain.Country;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CountryRepository extends JpaRepository<Country,Long> {
}
