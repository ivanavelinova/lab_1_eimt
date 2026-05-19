package mk.finki.ukim.lab_1.model.dto;


import mk.finki.ukim.lab_1.model.domain.Country;

public record CountryDto(
        Long id,
        String name,
        String continent
) {

    public static CountryDto from(Country country) {
        return new CountryDto(
                country.getId(),
                country.getName(),
                country.getContinent()
        );
    }
}