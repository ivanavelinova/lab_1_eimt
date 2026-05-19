package mk.finki.ukim.lab_1.service.application.impl;




import mk.finki.ukim.lab_1.model.domain.Country;
import mk.finki.ukim.lab_1.model.dto.CountryDto;
import mk.finki.ukim.lab_1.model.dto.CreateCountryDto;
import mk.finki.ukim.lab_1.model.dto.DisplayCountryDto;
import mk.finki.ukim.lab_1.service.application.CountryApplicationService;
import mk.finki.ukim.lab_1.service.domain.CountryService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CountryApplicationServiceImpl implements CountryApplicationService {

    private final CountryService countryService;

    public CountryApplicationServiceImpl(CountryService countryService) {
        this.countryService = countryService;
    }

    @Override
    public List<DisplayCountryDto> findAll() {
        return countryService.findAll()
                .stream()
                .map(DisplayCountryDto::from)
                .toList();
    }

    @Override
    public Optional<DisplayCountryDto> findById(Long id) {
        return countryService.findById(id)
                .map(DisplayCountryDto::from);
    }

    @Override
    public DisplayCountryDto create(CreateCountryDto dto) {
        Country country = new Country(dto.name(), dto.continent());
        return DisplayCountryDto.from(countryService.create(country));
    }

    @Override
    public Optional<DisplayCountryDto> update(Long id, CreateCountryDto dto) {
        Country country = new Country(dto.name(), dto.continent());
        return countryService.update(id, country)
                .map(DisplayCountryDto::from);
    }

    @Override
    public Optional<DisplayCountryDto> delete(Long id) {
        return countryService.deleteById(id)
                .map(DisplayCountryDto::from);
    }
}