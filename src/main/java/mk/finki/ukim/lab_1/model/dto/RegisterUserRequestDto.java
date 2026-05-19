package mk.finki.ukim.lab_1.model.dto;

import mk.finki.ukim.lab_1.model.domain.User;

public record RegisterUserRequestDto(
        String name,
        String surname,
        String email,
        String username,
        String password
) {
    public User toUser() {
        return new User(name, surname, email, username, password);
    }
}