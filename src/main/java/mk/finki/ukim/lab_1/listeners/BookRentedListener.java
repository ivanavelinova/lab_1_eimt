package mk.finki.ukim.lab_1.listeners;


import mk.finki.ukim.lab_1.events.BookRentedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public class BookRentedListener {

    @EventListener
    public void handle(BookRentedEvent event) {

        System.out.println("Book rented: " + event.getBook().getName());

        if(event.getBook().getAvailableCopies() == 0){
            System.out.println("Book is now OUT OF STOCK!");
        }
    }
}