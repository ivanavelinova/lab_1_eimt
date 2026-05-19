package mk.finki.ukim.lab_1.model.projection;


import mk.finki.ukim.lab_1.model.enums.BookState;
import mk.finki.ukim.lab_1.model.enums.Category;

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