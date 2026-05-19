package mk.finki.ukim.lab_1.service.application;


import mk.finki.ukim.lab_1.model.dto.CreateAuthorDto;
import mk.finki.ukim.lab_1.model.dto.DisplayAuthorDto;

import java.util.List;
import java.util.Optional;

public interface AuthorApplicationService {

    List<DisplayAuthorDto> findAll();

    Optional<DisplayAuthorDto> findById(Long id);

    DisplayAuthorDto create(CreateAuthorDto dto);

    Optional<DisplayAuthorDto> update(Long id, CreateAuthorDto dto);

    Optional<DisplayAuthorDto> delete(Long id);
}
