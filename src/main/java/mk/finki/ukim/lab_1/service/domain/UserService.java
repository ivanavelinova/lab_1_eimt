package mk.finki.ukim.lab_1.service.domain;


import java.util.Optional;
import mk.finki.ukim.lab_1.model.domain.User;
import org.springframework.security.core.userdetails.UserDetailsService;

public interface UserService extends UserDetailsService {
    Optional<User> findByUsername(String username);

    User register(User user);

    User login(String username, String password);
}
