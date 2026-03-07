package mk.finki.ukim.lab_1.model.dto;


import jakarta.validation.constraints.*;
import mk.finki.ukim.lab_1.model.domain.Category;

public class CreateBookDto {

    @NotBlank
    private String name;

    @NotNull
    private Category category;

    @NotNull
    private Long authorId;

    @Min(0)
    private Integer availableCopies;

    // getters setters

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

    public Long getAuthorId() {
        return authorId;
    }

    public void setAuthorId(Long authorId) {
        this.authorId = authorId;
    }

    public Integer getAvailableCopies() {
        return availableCopies;
    }

    public void setAvailableCopies(Integer availableCopies) {
        this.availableCopies = availableCopies;
    }
}
