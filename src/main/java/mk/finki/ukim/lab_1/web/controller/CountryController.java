package mk.finki.ukim.lab_1.web.controller;

import mk.finki.ukim.lab_1.model.domain.Country;
import mk.finki.ukim.lab_1.model.dto.CreateCountryDto;
import mk.finki.ukim.lab_1.model.dto.DisplayCountryDto;
import mk.finki.ukim.lab_1.service.application.CountryApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/countries")
public class CountryController {

    private final CountryApplicationService countryApplicationService;

    public CountryController(CountryApplicationService countryApplicationService) {
        this.countryApplicationService = countryApplicationService;
    }

    @GetMapping
    public List<DisplayCountryDto> findAll() {
        return countryApplicationService.findAll();
    }

    @GetMapping("/{id}")
    public DisplayCountryDto findById(@PathVariable Long id) {
        return countryApplicationService.findById(id)
                .orElseThrow(() -> new RuntimeException("Country not found"));
    }

    @PostMapping("/add")
    public DisplayCountryDto create(@RequestBody CreateCountryDto dto) {
        return countryApplicationService.create(dto);
    }

    @PutMapping("/{id}/edit")
    public DisplayCountryDto update(@PathVariable Long id,
                                    @RequestBody CreateCountryDto dto) {
        return countryApplicationService.update(id, dto)
                .orElseThrow(() -> new RuntimeException("Country not found"));
    }

    @DeleteMapping("/{id}/delete")
    public DisplayCountryDto delete(@PathVariable Long id) {
        return countryApplicationService.delete(id)
                .orElseThrow(() -> new RuntimeException("Country not found"));
    }
}