package mk.finki.ukim.lab_1.service.application;


import mk.finki.ukim.lab_1.model.dto.*;

import java.util.List;
import java.util.Optional;

public interface BookApplicationService {

    Optional<DisplayBookDto> findById(Long id);

    Optional<DisplayBookDetailsDto> findWithDetailsById(Long id);

    List<DisplayBookDto> findAll();

    DisplayBookDto create(CreateBookDto dto);

    Optional<DisplayBookDto> update(Long id, CreateBookDto dto);

    Optional<DisplayBookDto> delete(Long id);
}