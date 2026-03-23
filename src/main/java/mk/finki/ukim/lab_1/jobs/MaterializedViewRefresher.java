package mk.finki.ukim.lab_1.jobs;


import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class MaterializedViewRefresher {

    @PersistenceContext
    private EntityManager entityManager;

    @Scheduled(fixedDelay = 60000)
    public void refresh() {
        System.out.println("No refresh needed for H2 VIEW");
    }
}