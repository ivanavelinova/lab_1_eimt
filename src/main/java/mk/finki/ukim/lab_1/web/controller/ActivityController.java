package mk.finki.ukim.lab_1.web.controller;

import mk.finki.ukim.lab_1.model.domain.ActivityLog;
import mk.finki.ukim.lab_1.repository.ActivityLogRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/activity")
public class ActivityController {

    private final ActivityLogRepository repository;

    public ActivityController(ActivityLogRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public Page<ActivityLog> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size
    ) {
        return repository.findAll(PageRequest.of(page, size));
    }
}