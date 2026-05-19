package mk.finki.ukim.lab_1.model.dto;


import mk.finki.ukim.lab_1.model.domain.Country;

public record CreateCountryDto(
        String name,
        String continent
) {
    public Country toCountry() {
        Country c = new Country();
        c.setName(name);
        c.setContinent(continent);
        return c;
    }
}