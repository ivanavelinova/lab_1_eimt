package mk.finki.ukim.lab_1.model.dto;


import mk.finki.ukim.lab_1.model.domain.BookState;
import mk.finki.ukim.lab_1.model.domain.Category;

public class BookListDto {

    private Long id;
    private String name;
    private Category category;
    private BookState state;
    private Integer availableCopies;

    public BookListDto(Long id, String name, Category category,
                       BookState state, Integer availableCopies) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.state = state;
        this.availableCopies = availableCopies;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public BookState getState() {
        return state;
    }

    public void setState(BookState state) {
        this.state = state;
    }

    public Integer getAvailableCopies() {
        return availableCopies;
    }

    public void setAvailableCopies(Integer availableCopies) {
        this.availableCopies = availableCopies;
    }
}
