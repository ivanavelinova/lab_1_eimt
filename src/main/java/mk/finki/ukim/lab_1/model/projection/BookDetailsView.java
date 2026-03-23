package mk.finki.ukim.lab_1.model.projection;


import mk.finki.ukim.lab_1.model.domain.BookState;
import mk.finki.ukim.lab_1.model.domain.Category;

public interface BookDetailsView {

    Long getId();
    String getName();
    Category getCategory();
    BookState getState();
    Integer getAvailableCopies();

    String getAuthorName();
    String getAuthorSurname();
    String getAuthorCountry();
}