package mk.finki.ukim.lab_1.model.projection;


public interface BookViewProjection {

    Long getId();
    String getName();
    String getCategory();
    String getState();
    Integer getAvailableCopies();
    String getAuthorFullName();
    String getCountryName();
}
