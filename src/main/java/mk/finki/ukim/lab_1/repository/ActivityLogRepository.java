package mk.finki.ukim.lab_1.repository;


import mk.finki.ukim.lab_1.model.domain.ActivityLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {
}