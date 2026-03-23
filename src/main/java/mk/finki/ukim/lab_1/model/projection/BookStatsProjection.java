package mk.finki.ukim.lab_1.model.projection;

import mk.finki.ukim.lab_1.model.domain.Category;

public interface BookStatsProjection {

    Category getCategory();
    Long getTotalBooks();
    Integer getTotalAvailableCopies();
    Integer getBadBooks();
}