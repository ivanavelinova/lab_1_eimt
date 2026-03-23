package mk.finki.ukim.lab_1.listeners;


import mk.finki.ukim.lab_1.events.BookRentedEvent;
import mk.finki.ukim.lab_1.model.domain.ActivityLog;
import mk.finki.ukim.lab_1.repository.ActivityLogRepository;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class ActivityLogListener {

    private final ActivityLogRepository activityLogRepository;

    public ActivityLogListener(ActivityLogRepository activityLogRepository) {
        this.activityLogRepository = activityLogRepository;
    }

    @EventListener
    public void handle(BookRentedEvent event) {

        ActivityLog log = new ActivityLog(
                event.getBook().getName(),
                "BOOK_RENTED",
                LocalDateTime.now()
        );

        activityLogRepository.save(log);
    }
}
