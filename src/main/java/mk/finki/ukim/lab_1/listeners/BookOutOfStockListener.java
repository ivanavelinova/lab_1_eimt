package mk.finki.ukim.lab_1.listeners;


import mk.finki.ukim.lab_1.events.BookRentedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public class BookOutOfStockListener {

    @EventListener
    public void handle(BookRentedEvent event) {

        if(event.getBook().getAvailableCopies() == 0) {
            System.out.println("ALERT: Book '" +
                    event.getBook().getName() +
                    "' is OUT OF STOCK!");
        }
    }
}
