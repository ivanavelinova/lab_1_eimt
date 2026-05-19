package mk.finki.ukim.lab_1.model.exception;



public class CountryNotFoundException extends RuntimeException {

    public CountryNotFoundException(Long id) {
        super(String.format("Country with id %d was not found", id));
    }
}

