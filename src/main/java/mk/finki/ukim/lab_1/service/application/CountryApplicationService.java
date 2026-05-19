package mk.finki.ukim.lab_1.service.application;


import mk.finki.ukim.lab_1.model.dto.CountryDto;
import mk.finki.ukim.lab_1.model.dto.CreateCountryDto;
import mk.finki.ukim.lab_1.model.dto.DisplayCountryDto;

import java.util.List;
import java.util.Optional;

public interface CountryApplicationService {
    List<DisplayCountryDto> findAll();

    Optional<DisplayCountryDto> findById(Long id);

    DisplayCountryDto create(CreateCountryDto dto);

    Optional<DisplayCountryDto> update(Long id, CreateCountryDto dto);

    Optional<DisplayCountryDto> delete(Long id);
}
