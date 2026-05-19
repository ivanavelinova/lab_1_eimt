package mk.finki.ukim.lab_1.service.application;


import java.util.Optional;
import mk.finki.ukim.lab_1.model.dto.LoginUserRequestDto;
import mk.finki.ukim.lab_1.model.dto.LoginUserResponseDto;
import mk.finki.ukim.lab_1.model.dto.RegisterUserRequestDto;
import mk.finki.ukim.lab_1.model.dto.RegisterUserResponseDto;

public interface UserApplicationService {
    Optional<RegisterUserResponseDto> register(RegisterUserRequestDto registerUserRequestDto);

    Optional<LoginUserResponseDto> login(LoginUserRequestDto loginUserRequestDto);

    Optional<RegisterUserResponseDto> findByUsername(String username);
}
