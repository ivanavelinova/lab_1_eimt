package mk.finki.ukim.lab_1.model.dto;


import mk.finki.ukim.lab_1.model.domain.Author;

public record DisplayAuthorDto(
        Long id,
        String name,
        String surname,
        String countryName
) {
    public static DisplayAuthorDto from(Author author) {
        return new DisplayAuthorDto(
                author.getId(),
                author.getName(),
                author.getSurname(),
                author.getCountry().getName()
        );
    }
}
