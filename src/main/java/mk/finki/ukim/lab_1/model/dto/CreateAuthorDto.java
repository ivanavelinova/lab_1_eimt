package mk.finki.ukim.lab_1.model.dto;


import mk.finki.ukim.lab_1.model.domain.Author;
import mk.finki.ukim.lab_1.model.domain.Country;

public record CreateAuthorDto(
        String name,
        String surname,
        Long countryId
) {
    public Author toAuthor(Country country) {
        Author a = new Author();
        a.setName(name);
        a.setSurname(surname);
        a.setCountry(country);
        return a;
    }
}