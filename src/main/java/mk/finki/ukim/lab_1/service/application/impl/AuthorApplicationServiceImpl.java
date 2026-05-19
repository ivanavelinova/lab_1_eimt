package mk.finki.ukim.lab_1.service.application.impl;


import mk.finki.ukim.lab_1.model.domain.Author;
import mk.finki.ukim.lab_1.model.domain.Country;
import mk.finki.ukim.lab_1.model.dto.CreateAuthorDto;
import mk.finki.ukim.lab_1.model.dto.DisplayAuthorDto;
import mk.finki.ukim.lab_1.model.exception.CountryNotFoundException;
import mk.finki.ukim.lab_1.service.application.AuthorApplicationService;
import mk.finki.ukim.lab_1.service.domain.AuthorService;
import mk.finki.ukim.lab_1.service.domain.CountryService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AuthorApplicationServiceImpl implements AuthorApplicationService {

    private final AuthorService authorService;
    private final CountryService countryService;

    public AuthorApplicationServiceImpl(
            AuthorService authorService,
            CountryService countryService
    ) {
        this.authorService = authorService;
        this.countryService = countryService;
    }

    @Override
    public List<DisplayAuthorDto> findAll() {
        return authorService.findAll()
                .stream()
                .map(DisplayAuthorDto::from)
                .toList();
    }

    @Override
    public Optional<DisplayAuthorDto> findById(Long id) {
        return authorService.findById(id)
                .map(DisplayAuthorDto::from);
    }

    @Override
    public DisplayAuthorDto create(CreateAuthorDto dto) {

        Country country = countryService.findById(dto.countryId())
                .orElseThrow(() ->
                        new CountryNotFoundException(dto.countryId())
                );

        Author author = dto.toAuthor(country);

        return DisplayAuthorDto.from(
                authorService.create(author)
        );
    }

    @Override
    public Optional<DisplayAuthorDto> update(Long id, CreateAuthorDto dto) {

        Country country = countryService.findById(dto.countryId())
                .orElseThrow(() ->
                        new CountryNotFoundException(dto.countryId())
                );

        return authorService.findById(id)
                .map(existing -> {
                    existing.setName(dto.name());
                    existing.setSurname(dto.surname());
                    existing.setCountry(country);

                    return DisplayAuthorDto.from(
                            authorService.create(existing)
                    );
                });
    }

    @Override
    public Optional<DisplayAuthorDto> delete(Long id) {
        return authorService.deleteById(id)
                .map(DisplayAuthorDto::from);
    }
}
